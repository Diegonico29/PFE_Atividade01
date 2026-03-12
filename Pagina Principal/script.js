let produtos = [

    { id: 0, nome: "ps5", preco: "R$3.599,99" },
    { id: 1, nome: "RX7600", preco: "R$1.799,99" },
    { id: 2, nome: "Iphone 17", preco: "R$12.499,99" },
    { id: 3, nome: "Ryzen 9", preco: "R$3.959,99" },
    { id: 4, nome: "RTX5090", preco: "R$22.999,99" },
    { id: 5, nome: "Volante", preco: "R$1.749,99" },
    { id: 6, nome: "Fone Havit", preco: "R$149,99" },
    { id: 7, nome: "Note Asus", preco: "R$3.114,90" },
    { id: 8, nome: "SSD", preco: "R$499,99" },

];
let total = [];
let valor = 0;
let carrinhoProduct = [];

/* 
1ª vez -> produto[0]  carrinhoProduct[{ id: 0, nome: "ps5", preco: "R$3.500,00" }]
2ª vez -> produto[1] carrinhoProduct[{ id: 0, nome: "ps5", preco: "R$3.500,00" },{ id: 1, nome: "RX7600", preco: "R$1.700,00" },]
*/

//Adiciona +1 no numero de protudos no carrinho
let carrinhoCont = 0;

function adicionarProduto(indice) {

    carrinhoProduct.push(produtos[indice]);

    carrinhoCont++;
    valor += parseFloat(produtos[indice].preco.replace("R$", "").replace(".", "").replace(",", "."))
    document.getElementById("contador").innerText = carrinhoCont;

    localStorage.setItem("carrinhoCont", JSON.stringify(carrinhoCont));
    localStorage.setItem("valorTotal", JSON.stringify(valor));
    localStorage.setItem("ItensCarrinhos", JSON.stringify(carrinhoProduct));

    alert(`"Produto adicionado: " ${produtos[indice].nome} | Total: R$ ${valor}`);
}
