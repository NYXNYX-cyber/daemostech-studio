// A thirteen-unit grid for the display lettering. Each segment in the
// fine alphabet has its own rounded ends, like cells on an LED panel.
const solid = {
  A: [10, 'M0 13V9H1V6H2V3H3V1H4V0H6V1H7V3H8V6H9V9H10V13H8V10H2V13ZM3 8H7V6H6V3H4V6H3Z'],
  C: [9, 'M2 0H7V1H8V2H9V5H7V3H6V2H3V3H2V10H3V11H6V10H7V8H9V11H8V12H7V13H2V12H1V11H0V2H1V1H2Z'],
  D: [9, 'M0 0H6V1H7V2H8V3H9V10H8V11H7V12H6V13H0ZM2 2V11H5V10H6V9H7V4H6V3H5V2Z'],
  E: [8, 'M0 0H8V2H2V5H7V7H2V11H8V13H0Z'],
  G: [10, 'M2 0H8V1H9V2H10V4H8V3H7V2H3V3H2V10H3V11H7V10H8V8H5V6H10V11H9V12H8V13H2V12H1V11H0V2H1V1H2Z'],
  H: [9, 'M0 0H2V5H7V0H9V13H7V7H2V13H0Z'],
  I: [2, 'M0 0H2V13H0Z'],
  K: [
    10,
    'M0 0H2V6H3V5H4V4H5V3H6V2H7V1H8V0H10V2H9V3H8V4H7V5H6V6H5V7H6V8H7V9H8V10H9V11H10V13H8V12H7V11H6V10H5V9H4V8H3V9H2V13H0Z',
  ],
  M: [12, 'M0 0H2V2H3V4H4V6H5V8H7V6H8V4H9V2H10V0H12V13H10V5H9V7H8V9H7V11H5V9H4V7H3V5H2V13H0Z'],
  O: [9, 'M2 0H7V1H8V2H9V11H8V12H7V13H2V12H1V11H0V2H1V1H2ZM3 2V3H2V10H3V11H6V10H7V3H6V2Z'],
  R: [9, 'M0 0H7V1H8V2H9V6H8V7H7V8H6V9H7V10H8V11H9V13H7V12H6V11H5V10H4V9H3V8H2V13H0ZM2 2V6H6V5H7V3H6V2Z'],
  S: [
    9,
    'M2 0H7V1H8V2H9V4H7V3H6V2H3V3H2V5H3V5.5H7V6.5H8V7.5H9V11H8V12H7V13H2V12H1V11H0V9H2V10H3V11H6V10H7V8.5H6V7.5H2V6.5H1V5.5H0V2H1V1H2Z',
  ],
  T: [10, 'M0 0H10V2H6V13H4V2H0Z'],
  U: [9, 'M0 0H2V10H3V11H6V10H7V0H9V11H8V12H7V13H2V12H1V11H0Z'],
  W: [
    14,
    'M0 0H2V4H3V8H4V6H5V3H6V1H8V3H9V6H10V8H11V4H12V0H14V5H13V9H12V13H10V11H9V9H8V6H6V9H5V11H4V13H2V9H1V5H0Z',
  ],
  Y: [10, 'M0 0H2V2H3V4H4V6H6V4H7V2H8V0H10V3H9V5H8V7H7V8H6V13H4V8H3V7H2V5H1V3H0Z'],
  0: [10, 'M2 0H8V1H9V2H10V11H9V12H8V13H2V12H1V11H0V2H1V1H2ZM3 2V3H2V10H3V11H7V10H8V3H7V2Z'],
  1: [6, 'M0 3H1V2H2V1H3V0H5V11H6V13H0V11H3V4H2V5H0Z'],
  2: [9, 'M0 2H1V1H2V0H7V1H8V2H9V6H8V7H7V8H5V9H4V10H3V11H9V13H0V10H1V9H2V8H3V7H4V6H6V5H7V3H6V2H3V3H2V4H0Z'],
  3: [9, 'M0 0H9V2H8V3H7V4H6V5H7V6H8V7H9V11H8V12H7V13H2V12H1V11H0V9H2V10H3V11H6V10H7V8H6V7H3V5H4V4H5V3H6V2H0Z'],
  4: [10, 'M0 7H1V6H2V5H3V4H4V3H5V2H6V0H8V8H10V10H8V13H6V10H0ZM3 8H6V5H5V6H4V7H3Z'],
}
const fine = {
  A: [11, '0,10,1,3 1,8,1,2 2,5,1,3 3,3,1,2 4,1,1,2 5,0 6,1,1,2 7,3,1,2 8,5,1,3 9,8,1,2 10,10,1,3 2,8,7'],
  B: [9, '0,0,1,13 1,0,6 7,1 8,2,1,3 7,5 1,6,6 7,7 8,8,1,3 7,11 1,12,6'],
  C: [9, '2,0,5 1,1 0,2,1,9 1,11 2,12,5 7,11 8,9,1,2 7,1 8,2,1,2'],
  D: [10, '0,1,1,11 1,0,6 7,1 8,2 9,3,1,7 8,10 7,11 1,12,6'],
  E: [8, '0,1,1,11 1,0,7 1,6,6 1,12,7'],
  G: [9, '2,0,5 1,1 0,2,1,9 1,11 2,12,5 7,11 8,7,1,4 7,1 8,2,1,2 4,6,4'],
  H: [9, '0,0,1,13 1,6,7 8,0,1,13'],
  I: [1, '0,0,1,13'],
  L: [8, '0,0,1,12 1,12,7'],
  M: [11, '0,0,1,13 1,1,1,2 2,3,1,2 3,5,1,2 4,7,1,2 5,9 6,7,1,2 7,5,1,2 8,3,1,2 9,1,1,2 10,0,1,13'],
  N: [9, '0,0,1,13 1,1,1,2 2,3,1,2 3,5 4,6 5,7 6,8,1,2 7,10,1,2 8,0,1,13'],
  O: [9, '2,0,5 1,1 0,2,1,9 1,11 2,12,5 7,11 8,2,1,9 7,1'],
  R: [9, '0,0,1,13 1,0,6 7,1 8,2,1,4 7,6 1,7,6 4,8 5,9 6,10 7,11 8,12'],
  S: [9, '2,0,5 1,1 0,2,1,3 1,5 2,6,5 7,7 8,8,1,3 7,11 2,12,5 1,11 0,9,1,2 7,1 8,2,1,2'],
  T: [9, '0,0,4 4,1,1,12 5,0,4'],
  U: [9, '0,0,1,11 1,11 2,12,5 7,11 8,0,1,11'],
  Y: [11, '0,0,1,2 1,2 2,3 3,4 4,5 5,6,1,7 6,5 7,4 8,3 9,2 10,0,1,2'],
  ' ': [4, ''],
}

function lettering(word, thin = false) {
  const gap = thin ? 1.5 : 1.2
  let offset = 0
  const glyphs = [...word.toUpperCase()].map((c, index) => {
    const [width, data] = (thin ? fine : solid)[c]
    const shape = thin
      ? data
          .split(' ')
          .filter(Boolean)
          .map((segment) => {
            const [x, y, w = 1, h = 1] = segment.split(',').map(Number)
            return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".43"/>`
          })
          .join('')
      : `<path fill-rule="evenodd" d="${data}"/>`
    const glyph = `<g transform="translate(${offset})"><g style="--i:${index}">${shape}</g></g>`
    offset += width + gap
    return glyph
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 ${offset - gap} 13" preserveAspectRatio="none" fill="currentColor">${glyphs.join('')}</svg>`
}

if (typeof document !== 'undefined') {
  for (const title of document.querySelectorAll('[data-pixel]')) {
    const word = title.textContent.trim()
    title.innerHTML = lettering(word, title.dataset.pixel === 'fine')
    if (!title.hasAttribute('aria-hidden')) {
      const text = document.createElement('span')
      text.className = 'sr-only'
      text.textContent = word
      title.append(text)
    }
  }
}
