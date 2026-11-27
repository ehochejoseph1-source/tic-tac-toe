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
    const player1 = createPlayer("ebuka" , "X");
    const player2 = createPlayer("emeka" , "O");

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

    return {playRound , checkWinner , getWinner , getCurrentPlayer} 
})()


const DisplayController = (() => {
    let buttons = document.querySelectorAll(".cell")
    buttons.forEach(button => {
         
        button.addEventListener("click" , () => {
            let currentPlayer = gameController.getCurrentPlayer()

           button.textContent = currentPlayer.marker
           
        gameController.playRound(button.id)
           console.log(Gameboard.getBoard())
           let Win = gameController.checkWinner()
           if (Win !== undefined) {
            gameController.getWinner()
            console.log(gameController.checkWinner())
           }

          
        })
    })
})();






