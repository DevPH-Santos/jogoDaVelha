import { useState } from 'react'
import './App.css'

function Campo({ value, onCampoClick }) {
  return (
    <button className="campo" onClick={onCampoClick}>
      {value}
    </button>
  )
}

function H1(){
  return(

    <>
    
      <h1>Jogo da Velha</h1>

    </>

  )
}

function Tabuleiro({ xIsNext, campos, onPlay }) {

  function handleClick(i) {
    if (calcularVencedor(campos) || campos[i]) {
      return
    }

    const proximosCampos = campos.slice()
    if (xIsNext) {
      proximosCampos[i] = 'X'
    } else {
      proximosCampos[i] = 'O'
    }

    onPlay(proximosCampos)

  }

  const vencedor = calcularVencedor(campos)
  let status
  if (vencedor) {
    status = 'Vencedor: ' + vencedor
  } else {
    status = 'Proximo jogador: ' + (xIsNext ? 'X' : 'O')
  }

  return (
    <>

      <header>

        <div className="status">{status}</div>

      </header>

      <div className="quadro">

        <div className="linhas">

          <Campo className='campos' value={campos[0]} onCampoClick={() => handleClick(0)}></Campo>
          <Campo className='campos' value={campos[1]} onCampoClick={() => handleClick(1)}></Campo>
          <Campo className='campos' value={campos[2]} onCampoClick={() => handleClick(2)}></Campo>

        </div>

        <div className="linhas">

          <Campo className='campos' value={campos[3]} onCampoClick={() => handleClick(3)}></Campo>
          <Campo className='campos' value={campos[4]} onCampoClick={() => handleClick(4)}></Campo>
          <Campo className='campos' value={campos[5]} onCampoClick={() => handleClick(5)}></Campo>

        </div>

        <div className="linhas">

          <Campo className='campos' value={campos[6]} onCampoClick={() => handleClick(6)}></Campo>
          <Campo className='campos' value={campos[7]} onCampoClick={() => handleClick(7)}></Campo>
          <Campo className='campos' value={campos[8]} onCampoClick={() => handleClick(8)}></Campo>

        </div>

      </div>

    </>
  )
}

export default function Jogo() {
  const [historico, setHistorico] = useState([Array(9).fill(null)])
  const [jogada, setJogada] = useState(0)
  const xIsNext = jogada % 2 === 0
  const campoAtual = historico[jogada]

  function handlePlay(proximosCampos) {
    const proximoHistorico = [...historico.slice(0, jogada + 1), proximosCampos]
    setHistorico(proximoHistorico)
    setJogada(proximoHistorico.length - 1)
  }

  function mover(proximoMovimento) {
    //se for pressionado o botao de movimento 0 (Iniciar o jogo), tudo é restaurado
    if(proximoMovimento === 0){
      setHistorico([Array(9).fill(null)])
      setJogada(0)
    }
    else{

      setJogada(proximoMovimento)

    }

  }

  const movimentos = historico.map((campos, movimento) => {
    let descricao
    let classeBtn
    if (movimento > 0) {
      descricao = 'Vai para #' + movimento
      classeBtn = 'btnMoves'
    }
    else {
      descricao = 'Iniciar jogo'
      classeBtn = 'btnPlayGame'
    }

    return (
      <li key={movimento}>

        <button onClick={() => mover(movimento)} className={classeBtn}> {descricao} </button>

      </li>
    )

  })

  return (
    <div className="jogo">

      <H1/>

      <div className="tabuleiro">
        <Tabuleiro xIsNext={xIsNext} campos={campoAtual} onPlay={handlePlay} />
      </div>

      <div className="jogo-info">

        <ol>{movimentos}</ol>

      </div>

    </div>
  )

}

function calcularVencedor(campos) {
  const linhas = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],

  ]

  for (let i = 0; i < linhas.length; i++) {
    const [a, b, c] = linhas[i];
    if (campos[a] && campos[a] === campos[b] && campos[a] === campos[c]) {
      return campos[a]
    }

  }

  return null

}