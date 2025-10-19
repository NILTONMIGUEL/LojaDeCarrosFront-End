let listaDeCarros = [
    {
        'nome':'Honda Civic',
        'img':'images/HondaCivic.png',
        'descricao':'O Honda Civic é um carro compacto conhecido por sua confiabilidade e eficiência de combustível.'
    },
    {
        'nome':'Aston Martin',
        'img':'images/AstonMartin.png',
        'descricao':'O Aston Martin é um carro esportivo de luxo britânico, famoso por seu design elegante e desempenho excepcional.'
    },
    {
        'nome':'Ford Mustang',
        'img':'images/FordMustang.png',
        'descricao':'O Ford Mustang é um ícone americano, conhecido por seu estilo agressivo e potência robusta.'
    },
    {
        'nome':'Porsche 718',
        'img':'images/Porsche718.png',
        'descricao':'O Porsche 718 é um carro esportivo de alto desempenho, reconhecido por sua engenharia precisa e dirigibilidade excepcional.'
    },
    {
        'nome':'Toyota GR',
        'img':'images/ToyotaGR.png',
        'descricao':'O Toyota GR é um carro esportivo desenvolvido pela divisão Gazoo Racing da Toyota, conhecido por sua performance dinâmica e tecnologia avançada.'
    },
    {
        'nome':'Bugatti',
        'img':'images/Bugatti.png',
        'descricao':'O Bugatti é um carro de luxo e alta performance, famoso por sua velocidade extrema e design exclusivo.'
    },
    {
        nome:'Camaro',
        img:'images/Camaro.png',
        descricao:'O Chevrolet Camaro é um carro esportivo americano conhecido por seu design agressivo e desempenho potente.'  
    },
    {
        'nome':'Sedan Roxo Fake',
        'img':'images/Sedan Fake.png',
        'descricao':'O Sedan é um carro de passeio com quatro portas, conhecido por seu conforto e espaço interno.'
    }
];

listaDeCarros.map((carro, posicao)=>{
    let cardCarro=document.getElementById('card');
    cardCarro.innerHTML+=`<div class="col ">
                <div class="card m-auto" style="width: 18rem; height: 100%">
                    <img src="${carro.img}" class="card-img-top" alt="shutterstock">
                    <div class="card-body">
                        <h5 class="card-title">${carro.nome}</h5>
                        <a href="#" class="btn btn-light" onclick ="abrirModal('${posicao}',event)"><i class="bi bi-zoom-in"></i>Ver</a>
                    </div>
                </div>
                </div>`;
});

function abrirModal(posicao,e){
    e.preventDefault();
    let carroSelecionado = listaDeCarros[posicao];
    document.getElementById('CarName').innerHTML = carroSelecionado.nome;
    document.getElementById('imgModal').src = carroSelecionado.img;
    document.getElementById('descricaoModal').innerHTML = carroSelecionado.descricao;

    new bootstrap.Modal('#modalCar').show();
    
 };

 function alterarTema(){
    let tema = document.querySelector("html").getAttribute("data-bs-theme");
    if(tema === "dark"){
        document.querySelector("html").setAttribute("data-bs-theme","light");
        document.querySelector('#alterTheme ').innerHTML = '<i class="bi bi-moon"></i>';
    }
    else{
        document.querySelector("html").setAttribute("data-bs-theme","dark");
        document.querySelector('#alterTheme').innerHTML = '<i class="bi bi-brightness-high"></i>';
    }
 }