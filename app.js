// app.js
import { readFile } from 'fs';
import * as tic from './src/tic-tac-toe.js';
import { question } from 'readline-sync';


let config = {
        "board": "         ",
        "playerLetter": "X",
        "computerLetter": "O",
        "computerMoves": []
    };

let gameEnd = false;
let computerMoveIndex = 0;
let playerMove = config.playerLetter === "X";

function getComputerMove(board){
    if (computerMoveIndex < config.computerMoves.length){
        board[tic.rowColToIndex(board, tic.algebraicToRowCol(config.computerMoves[computerMoveIndex]).row, tic.algebraicToRowCol(config.computerMoves[computerMoveIndex]).col)] = config.computerLetter;
        computerMoveIndex ++;
        return;
    }
    else{
        for (let i = 0; i < board.length; i ++){
            if (board[i] === ' '){
                board[i] = config.computerLetter;
                return;
            }
        } 
    }    
}

function displayBoard(board){
    const boardSize = Math.sqrt(board.length); 
    let numStr = "    ";
    for (let i = 0; i < boardSize; i++){
       numStr += i + 1;
       numStr += "   ";
    }
    console.log(numStr);
    let char = 65;
    let delimiterStr = "+---";
    delimiterStr = delimiterStr.repeat(boardSize);
    delimiterStr += "+";
    
    for (let i = 0; i < boardSize; i ++){
        console.log("  " + delimiterStr);
        let rowStr = String.fromCharCode(char);
        char ++;
        for (let j = 0; j < boardSize; j ++){
            
            rowStr += " | ";
            rowStr += board[tic.rowColToIndex(board, i, j)];
        }
        console.log(rowStr + " |");
    }
    console.log("  " + delimiterStr);
}

function checkGameEnd(board){
    displayBoard(board);
    if (tic.getWinner(board) === config.playerLetter){
        console.log("Player won!");
        gameEnd = true;
    }
    if (tic.getWinner(board) === config.computerLetter){
        console.log("Computer won!");
        gameEnd = true;
    }
    if (tic.isBoardFull(board)){
        console.log("It's a draw!");
        gameEnd = true;
    }
    
}

function displayGameInfo(board){
    if(config.computerMoves.length > 0){
        console.log("Computer will make the following moves: " + config.computerMoves);
    }
    console.log("Player is " + config.playerLetter);
    displayBoard(board);
    while (!gameEnd){
        while (playerMove){
            const answer = question('What\'s your move? ');
            if (tic.algebraicToRowCol(answer) && tic.isValidMove(board, answer)){
                board[tic.rowColToIndex(board, tic.algebraicToRowCol(answer).row, tic.algebraicToRowCol(answer).col)] = config.playerLetter;
                playerMove = false;
            }
            else{
                console.log("Your move must be in algebraic format, and it must specify an existing empty cell!");
            }
            checkGameEnd(board);
            
        }
        if (!playerMove){
            if (gameEnd){
                return;
            }
            question('Press <ENTER> to show computer move...');
            getComputerMove(board);
            checkGameEnd(board);
            playerMove = true;
        }
    }
    displayBoard(board);
}

if (process.argv.length === 3) {
    readFile(process.argv[2], (err, data) => {
        if (err) {
            console.error("Configuration file not found");
            return;
        }
        config = JSON.parse(data);
        displayGameInfo(tic.boardFromString(config.board));
    });
}
else{
    displayGameInfo(tic.boardFromString(config.board));
}

