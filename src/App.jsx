import { useState } from 'react'
import './App.css'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

function Campo({ value, onCampoClick }) {
  return (
    <button className="campo" onClick={onCampoClick}>
      {value}
    </button>
  )
}

function H1() {
  return (
    <>
      <h1>Jogo da Velha</h1>
    </>
  )
}

function Tabuleiro({ xIsNext, campos, onPlay, vencedor, deuVelha }) {  // recebe vencedor e deuVelha como props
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

  let status
  if (vencedor) {
    status = 'Vencedor: ' + vencedor
  } else if (deuVelha) {
    status = 'Deu Velha!'  // mensagem para empate
  } else {
    status = 'Próximo jogador: ' + (xIsNext ? 'X' : 'O')
  }

  return (
    <>
      <header>
        <div className='status' >{status}</div>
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

  const vencedor = calcularVencedor(campoAtual)
  const deuVelha = !vencedor && campoAtual.every(campo => campo !== null)  // qnd dar empate nao vai existir vencedor e todos os capos tem q estar preenchidos

  function handlePlay(proximosCampos) {
    const proximoHistorico = [...historico.slice(0, jogada + 1), proximosCampos]
    setHistorico(proximoHistorico)
    setJogada(proximoHistorico.length - 1)
  }

  function mover(proximoMovimento) {
    if (proximoMovimento === 0) {
      setHistorico([Array(9).fill(null)])
      setJogada(0)
    } else {
      setJogada(proximoMovimento)
    }
  }

  const movimentos = historico.map((campos, movimento) => {
    let descricao
    let classeBtn
    if (movimento > 0) {
      descricao = 'Vai para #' + movimento
      classeBtn = 'btnMoves'
    } else {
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
    <>

      {vencedor && (
        <DotLottieReact
          src="https://lottie.host/b3c00a68-8fd1-40ed-8734-2808507e3742/fxm59ZCy7Y.lottie"
          autoplay
          loop
          style={{ zIndex: '-1', position: 'absolute', bottom: '0', right: '0' }}
        />
      )}

      <div className="jogo">
        <H1 />

        <div className="tabuleiro">
          <Tabuleiro xIsNext={xIsNext} campos={campoAtual} onPlay={handlePlay} vencedor={vencedor} deuVelha={deuVelha} />
        </div>

        <div className="jogo-info">
          <ol>{movimentos}</ol>
        </div>
      </div>
    </>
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