let nome = prompt("Qual é seu nome Completo?").toLowerCase()
let idade = parseInt(prompt("Qual é sua idade?"))

if(idade >= 18 && idade <= 100){
    alert(`Olá ${nome}! Você tem acesso completo. Bem vindo(a) a Plataforma!` )
} else if (nome == "admin") {
    alert(`Bem-vindo(a), Admin! Acesso total liberado. `)
} else if (nome == "moderador" && idade >= 16) {
    alert(`Olá, Moderador! Acesso liberado para a área de Moderação.`) 
} else if (idade >= 13 && idade <= 17) {
    alert(`Acesso negado. Você pode participar do nosso programa Jovem Aprendiz!`)
} else {
    alert("Acesso negado. O conteúdo é exclusivo para maiores de 18 anos.")

} 
