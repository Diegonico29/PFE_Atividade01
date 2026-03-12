let listaCarrinho = JSON.parse(localStorage.getItem("ItensCarrinhos")) || [];

document.addEventListener("DOMContentLoaded", () => {

    const lista = document.getElementById("listaCarrinho");
    const totalElemento = document.getElementById("total");

    let total = 0;

    listaCarrinho.forEach(produto => {

        lista.innerHTML += `
            <div class="itemCarrinho">
                <h3>${produto.nome}</h3>
                <p>Preço: R$ ${produto.preco}</p>
            </div>
        `;

        let precoNumero = produto.preco
            .replace("R$", "")
            .replace(/\./g, "")
            .replace(",", ".");

        total += parseFloat(precoNumero);

    });

    totalElemento.innerText = "Total: R$ " +
        total.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

});