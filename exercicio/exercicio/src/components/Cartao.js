function Cartao(props){
    return(
        <div>
            <img src= {props.foto} alt= {props.nome}/>
            <p> Nome do Usuário: {props.nome}</p>
            <p> Profissão: {props.prof}</p>
            <p>Descrição do Usuário : {props.desc}</p>
        </div>
    )
}

export default Cartao