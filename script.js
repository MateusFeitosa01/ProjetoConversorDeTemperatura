const numeroTemperatura = document.getElementById('numeroTemperatura')
const primeiraSelecao = document.getElementById('primeiraSelecao')
const segundaSelecao = document.getElementById('segundaSelecao')
const displayResultado = document.getElementById('displayResultado')
const displayOperacao = document.getElementById('displayOperacao')

const conversao = (primeiraSelecao, segundaSelecao, temperaturaOriginal) =>{
    let temperaturaConvertida = 0
    let sinal = ''
    let formula = ''
        if(primeiraSelecao == 'C'){
            if(segundaSelecao == 'F'){
                temperaturaConvertida = (temperaturaOriginal * 9/5) + 32

                sinal = '°F'

                formula = `(${temperaturaOriginal}°C × 9/5) + 32 = ${temperaturaConvertida.toFixed(2)}°F`
            }else if(segundaSelecao == 'K'){
                temperaturaConvertida = (temperaturaOriginal + 273.15)

                sinal = ' K'

                formula = `${temperaturaOriginal}°C + 273,15 = ${temperaturaConvertida.toFixed(2)} K`
            }else{
                temperaturaConvertida = temperaturaOriginal

                sinal = '°C'

                formula = `${temperaturaOriginal}°C = ${temperaturaConvertida.toFixed(2)}°C`
            }
        }else if(primeiraSelecao == 'F'){
            if(segundaSelecao == 'C'){
                temperaturaConvertida = (temperaturaOriginal - 32)* 5/9

                sinal = '°C'

                formula = `(${temperaturaOriginal} - 32)* 5/9 = ${temperaturaConvertida.toFixed(2)}`
            }else if(segundaSelecao == 'K'){
                temperaturaConvertida = (temperaturaOriginal - 32) * 5/9 + 273.15

                sinal = ' K'

                formula = `(${temperaturaOriginal} - 32) * 5/9 + 273.15 = ${temperaturaConvertida.toFixed(2)}`
            }else{
                temperaturaConvertida = temperaturaOriginal

                sinal = '°F'

                formula = `${temperaturaOriginal}°F = ${temperaturaConvertida.toFixed(2)}°F` 
            }
        }else if(primeiraSelecao == 'K'){
            if(segundaSelecao == 'C'){
                temperaturaConvertida = temperaturaOriginal - 273.15

                sinal = '°C'

                formula = `${temperaturaOriginal} - 273.15 = ${temperaturaConvertida.toFixed(2)}`
            }else if(segundaSelecao == 'F'){
                temperaturaConvertida = (temperaturaOriginal - 273.15) * 9/5 + 32

                sinal = '°F'

                formula = `(${temperaturaOriginal} - 273.15) * 9/5 + 32 = ${temperaturaConvertida.toFixed(2)}`
            }else{
                temperaturaConvertida = temperaturaOriginal

                sinal = ' K'

                formula = `${temperaturaOriginal} K = ${temperaturaConvertida.toFixed(2)} K`
            }
        }

    
    return {sinal, temperaturaConvertida, formula} 
}

const principal = (button) =>{
    const { temperaturaConvertida, sinal, formula } = conversao(primeiraSelecao.value, segundaSelecao.value, parseFloat(numeroTemperatura.value))

    displayResultado.innerText = `${temperaturaConvertida.toFixed(2)}${sinal}`

    displayOperacao.innerText = formula
} 
