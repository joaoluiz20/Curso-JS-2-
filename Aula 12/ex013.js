var  agora = new Date()
var diasem = agora.getDay()
switch (diasem) {
    case 0 :
        console.log('hoje é Domingo')
        break
    case  1:
        console.log('Hoje é Segunda-Feira')
        break    
    case  2 :
        console.log('hoje é Terça-Feira')
        break
    case  3:
        console.log('Hoje é Quarta-Feira')
        break
    case  4 :
        console.log('hoje é Quinta-Feira')
        break
    case 5:
        console.log('Hoje é Sexta-Feira')
        break
    case 6 :
        console.log('Hoje é Sabado')
        break
    default :
        console.log('[ERRO] Onde tu tá que esse dia ai não existe kkkk')
}
