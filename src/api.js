export function fetchTip() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Разбивайте большую задачу на маленькие шаги.'), 1500)
  })
}
