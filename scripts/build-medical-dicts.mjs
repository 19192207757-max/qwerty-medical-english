import { mkdir, readFile, writeFile } from 'node:fs/promises'

const source = new URL('../docs/medical-english-vocabulary.tsv', import.meta.url)
const dictionaryDirectory = new URL('../public/dicts/', import.meta.url)
const curriculum = [
  ['histology', '组织学', '上皮、结缔组织、肌与神经、器官显微结构'],
  ['embryology', '胚胎学', '配子与受精、胚层、胎膜胎盘、器官发生'],
  ['anatomy', '解剖学', '方位与运动、骨骼肌肉、内脏、神经血管'],
  ['biochemistry', '生物化学', '蛋白质与酶、糖脂代谢、核酸与基因表达'],
  ['immunology', '医学免疫学', '抗原抗体、补体、免疫应答、耐受与超敏反应'],
]
const wordsBySubject = new Map(curriculum.map(([slug]) => [slug, []]))
const seen = new Set()
let subject

for (const [index, line] of (await readFile(source, 'utf8')).split(/\r?\n/).entries()) {
  if (!line) continue
  if (line.startsWith('@') && wordsBySubject.has(line.slice(1))) {
    subject = line.slice(1)
    seen.clear()
    continue
  }
  const [name, translation, extra] = line.split('\t')
  if (!subject || !/^[a-zA-Z][a-zA-Z0-9]*(?:[ -][a-zA-Z0-9]+)*$/.test(name) || !translation?.trim() || extra !== undefined) {
    throw new Error(`Invalid vocabulary entry on line ${index + 1}: ${line}`)
  }
  if (seen.has(name.toLowerCase())) throw new Error(`Duplicate word in ${subject}: ${name}`)
  seen.add(name.toLowerCase())
  wordsBySubject.get(subject).push({ name, trans: translation.split('；'), usphone: '', ukphone: '' })
}

await mkdir(dictionaryDirectory, { recursive: true })
const dictionaries = []
for (const [slug, name, description] of curriculum) {
  const words = wordsBySubject.get(slug)
  if (!words.length) throw new Error(`Empty dictionary: ${slug}`)
  const id = `medical-${slug}`
  await writeFile(new URL(`${id}.json`, dictionaryDirectory), JSON.stringify(words, null, 2) + '\n')
  dictionaries.push({ id, name, description, url: `/dicts/${id}.json`, length: words.length })
}
const metadata = new URL('../src/resources/medicalDictionaries.json', import.meta.url)
await writeFile(metadata, JSON.stringify(dictionaries, null, 2) + '\n')
console.log(dictionaries.map(({ name, length }) => `${name} ${length}`).join(' / '))
