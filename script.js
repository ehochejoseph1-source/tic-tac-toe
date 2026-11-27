 let entrance = document.getElementById("entrance")
entrance.showModal()
let message = document.querySelector("h3")
let restartBtn = document.querySelector(".restart")
let replayBtn = document.querySelector(".replay")
const Gameboard = (() => {
    const board = ["" , "" , "" , "" , "" , "" , "" , "" , ""]

    function placeMarker(position , marker) {
        board[position] = marker;
    };

    function getBoard() {
        return board
    }

    function resetBoard() {
        board.fill("");
    }

    return {
        placeMarker , getBoard , resetBoard
    }
}


)()

function createPlayer(name , marker) {
    return {name , marker} 
}
   
const gameController = (() => {
    let turncount = 0;
    let player1;
    let player2;

    function restartRound() {
        Gameboard.resetBoard()
         turncount = 0
    }

    let startB = document.querySelector(".start")
    startB.addEventListener("click", () => {
        let firstPlayer = document.getElementById("first")
        let secondPlayer = document.getElementById("second")

        player1 = createPlayer(firstPlayer.value , "X");
        player2 = createPlayer(secondPlayer.value , "O");
    }) 
   
    

    function getCurrentPlayer() {
        if (turncount % 2 === 0) {
            return player1
        }
        else {
            return player2
        }
    }

    function playRound(position) {
       let currentPlayer = getCurrentPlayer()
       let currentBoard = Gameboard.getBoard()

       if (currentBoard[position] === "") {
        Gameboard.placeMarker(position , currentPlayer.marker);
        turncount++;
        checkWinner()
       }
    }
    
    function checkWinner() {
        const board = Gameboard.getBoard()
        const winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ]
        
        for (const combination of winningCombinations) {
            if (board[combination[0]] !== "" && board[combination[0]] === board[combination[1]] && board[combination[1]] === board[combination[2]]) {
               
                return board[combination[0]];
                
            }
        }
        
    }

    function getWinner() {
        let winner = {}
      const winningMarker = checkWinner()
        if (winningMarker === player1.marker) {
           winner = player1
        }
        else if (winningMarker === player2.marker) {
          winner = player2
           
        }
         console.log(winner.name)
            return winner.name
       
       
    }

    return {playRound ,restartRound , checkWinner , getWinner , getCurrentPlayer , turncount} 
})()


const DisplayController = (() => {
    let buttons = document.querySelectorAll(".cell")
    buttons.forEach(button => {
         
        button.addEventListener("click" , () => {
            let currentPlayer = gameController.getCurrentPlayer()

          if ( button.textContent === "") {
             button.textContent = currentPlayer.marker
          }
           
        gameController.playRound(button.id)
           console.log(Gameboard.getBoard())
           let Win = gameController.checkWinner()
           if (Win !== undefined) {
           let winner = gameController.getWinner()
            console.log(gameController.checkWinner())
            message.textContent = `${winner} has won`
            buttons.forEach(button => {
            button.disabled = true
           })
        } else if (Gameboard.getBoard().every(cell => cell !== "")) {
            console.log("it is a draw")
            message.textContent = "it is a draw"
            buttons.forEach(button => {
            button.disabled = true
           })
        }
          
           
        })       
    }) 
    restartBtn.addEventListener("click" , () => {
        message.textContent = ""
        gameController.restartRound()
    buttons.forEach(button => {
        button.textContent = ""
        button.disabled = false
    })
    entrance.showModal()
})
     replayBtn.addEventListener("click" , () => {
        message.textContent = ""
        gameController.restartRound()
    buttons.forEach(button => {
        button.textContent = ""
        button.disabled = false
    })
})
})();

