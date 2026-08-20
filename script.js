let carros = [
    {
        imagem: "./imagem/IMG_2008.webp",
        nome: "Jeep Compass 2026",
        preco: "A partir de R$ 174.990",
        informacoes:
            "O Jeep Compass 2026 é um SUV moderno que combina conforto, tecnologia e desempenho. Possui um visual marcante, espaço interno confortável e recursos para tornar a experiência de dirigir mais agradável. É uma opção versátil para a cidade e para viagens."
    },

    {
        imagem: "./imagem/IMG_2026.webp",
        nome: "Volkswagen Virtus 2026",
        preco: "Preço a consultar",
        informacoes:
            "O Volkswagen Virtus 2026 é um sedã conhecido pelo bom espaço interno e pelo porta-malas. O modelo combina conforto, tecnologia e praticidade, sendo uma opção interessante para quem procura um carro para o dia a dia e também para viagens."
    },

    {
        imagem: "./imagem/IMG_2034.webp",
        nome: "Fiat Argo 2026",
        preco: "A partir de R$ 92.990",
        informacoes:
            "O Fiat Argo 2026 é um hatch compacto, moderno e prático. Seu tamanho facilita as manobras e a utilização no trânsito urbano. O modelo também oferece conforto e recursos de tecnologia para o uso cotidiano."
    },

    {
        imagem: "./imagem/IMG_2222.webp",
        nome: "Volkswagen Nivus Highline 2026",
        preco: "R$ 173.290",
        informacoes:
            "O Volkswagen Nivus Highline 2026 é um SUV compacto com visual esportivo. A versão Highline possui equipamentos de tecnologia e conforto, além de um interior moderno e recursos que ajudam na segurança e na condução."
    },

    {
        imagem: "./imagem/IMG_2424.webp",
        nome: "Toyota Corolla 2026",
        preco: "Preço a consultar",
        informacoes:
            "O Toyota Corolla 2026 é um sedã conhecido pelo conforto e pela tecnologia. O modelo oferece um interior confortável e diversos recursos de segurança e assistência ao motorista, sendo uma opção tradicional entre os sedãs."
    },

    {
        imagem: "./imagem/IMG_2009.webp",
        nome: "Chevrolet Tracker 2026",
        preco: "A partir de R$ 119.990",
        informacoes:
            "O Chevrolet Tracker 2026 é um SUV compacto que combina tecnologia, conforto e praticidade. O modelo possui um interior moderno e recursos de conectividade e segurança, sendo adequado para o uso na cidade e também para viagens."
    }
];

let index = 0;


/* ATUALIZA FOTO, NOME E PREÇO */

function atualizarCarro() {

    document.getElementById("imagem").src =
        carros[index].imagem;

    document.getElementById("imagem").alt =
        carros[index].nome;

    document.getElementById("nomeCarro").textContent =
        carros[index].nome;

    document.getElementById("preco").textContent =
        carros[index].preco;

    // Fecha o texto do Saiba Mais ao trocar de carro
    document.getElementById("informacoes").style.display = "none";

    document.getElementById("informacoes").innerHTML = "";
}


/* PRÓXIMO CARRO */

function proxima() {

    index++;

    if (index >= carros.length) {
        index = 0;
    }

    atualizarCarro();
}


/* CARRO ANTERIOR */

function anterior() {

    index--;

    if (index < 0) {
        index = carros.length - 1;
    }

    atualizarCarro();
}


/* BOTÃO SAIBA MAIS */

function saibaMais() {

    let caixa = document.getElementById("informacoes");

    if (caixa.style.display === "none" || caixa.style.display === "") {

        caixa.innerHTML =
            "<strong>" +
            carros[index].nome +
            "</strong><br><br>" +
            carros[index].informacoes;

        caixa.style.display = "block";

    } else {

        caixa.style.display = "none";
    }
}