import {readFile,writeFile,mkdir} from 'node:fs/promises'

//Lectura de archivo
const content=await readFile('./archivo.txt','utf-8')
console.log(content)
 
// Creación de carpetas
const outputDir='output/files/documents'

await mkdir(outputDir,{recursive:true})

// Escritura de archivo
const uppercaseContent=content.toUpperCase()
await writeFile(`./${outputDir}/archivo-uppercase.txt`,uppercaseContent)
console.log('Archivo creado con contenido en mayúsculas')