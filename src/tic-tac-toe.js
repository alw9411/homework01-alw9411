// tic-tac-toe.js
function repeat(initVal, length) {
  return Array(length).fill(initVal);
}

function generateBoard(rows, cols, initialValue) {
  const blankValue = initialValue || " ";
  return repeat(blankValue, rows * cols);
}

function boardFromString(s){
  if (!Number.isInteger(Math.sqrt(s.length))) {
    return null;
  }
  for (const char of s){
    if (char !== 'X' && char !== 'O' && char !== ' '){
      return null;
    }
  }
  return s.split("");
}

function rowColToIndex(board, row, col) {
  const boardSize = Math.sqrt(board.length);
  return row * boardSize + col;
}

function indexToRowCol(board, i) {
  const boardSize = Math.sqrt(board.length);
  const row = Math.floor(i/boardSize);
  const col = i - boardSize * row;
  return {row, col};
}

function setBoardCell(board, letter, row, col){
  const boardCopy = board.slice();
  boardCopy[rowColToIndex(boardCopy, row, col)] = letter;
  return boardCopy;
}

function algebraicToRowCol(algebraicNotation){
  if (algebraicNotation.length !== 2 && algebraicNotation.length !== 3){
    return undefined;
  }
  for (let i = 0; i < algebraicNotation.length; i++){
    const char = algebraicNotation.charCodeAt(i);
    if (!(char > 47 && char < 58) && !(char > 64 && char < 91))
      {return undefined;} 
  }
  const row = algebraicNotation.charCodeAt(0) - 65;
  if (row < 0 || row > 25){
    return undefined;
  }
  const col = algebraicNotation.slice(1) - 1;
  return {row, col};
}

function placeLetter(board, letter, algebraicNotation){
  const boardCopy = board.slice();
  boardCopy[rowColToIndex(boardCopy, algebraicToRowCol(algebraicNotation).row, algebraicToRowCol(algebraicNotation).col)] = letter;
  return boardCopy;
}

function getWinner(board){
  const boardSize = Math.sqrt(board.length);
  let foundWinner = false;
  // check rows
  for (let i = 0; i < boardSize; i++){
    foundWinner = true;
    for (let j = 0; j < boardSize - 1; j++){
      if (board[rowColToIndex(board, i, j)] !== board[rowColToIndex(board, i, j + 1)] || board[rowColToIndex(board, i, 0)] === ' '){
        foundWinner = false;
      } 
    }
    if (foundWinner){
      return board[rowColToIndex(board, i, 0)];
    }
  }
  // check cols
  for (let i = 0; i < boardSize; i++){
    foundWinner = true;
    for (let j = 0; j < boardSize - 1; j++){
      if (board[rowColToIndex(board, j, i)] !== board[rowColToIndex(board, j + 1, i)] || board[rowColToIndex(board, 0, i)] === ' '){
        foundWinner = false;
      } 
    }
    if (foundWinner){
      return board[rowColToIndex(board, 0, i)];
    }
  }
  // check upper left to bottom right diagonal
  foundWinner = true;
  for (let i = 0; i < boardSize - 1; i++){
    if (board[rowColToIndex(board, i, i)] !== board[rowColToIndex(board, i + 1, i + 1)] || board[0] === ' '){
      foundWinner = false;
    }
  }
  if (foundWinner){
    return board[0];
  }
  // check upper right to bottom left diagonal
  foundWinner = true;
  for (let i = 0; i < boardSize - 1; i++){
    if (board[rowColToIndex(board, boardSize - i - 1, i)] !== board[rowColToIndex(board, boardSize - i - 2, i + 1)] || board[boardSize - 1] === ' '){
      foundWinner = false;
    }
  }
  if (foundWinner){
    return board[boardSize - 1];
  }
  return undefined;
}

function isBoardFull(board){
  return !board.includes(' ');
}

function isValidMove(board, algebraicNotation){
  if (!algebraicToRowCol(algebraicNotation)){
    return false;
  }
  const boardSize = Math.sqrt(board.length);
  const row = algebraicToRowCol(algebraicNotation).row;
  const col = algebraicToRowCol(algebraicNotation).col;
  if (row >= boardSize || col >= boardSize || row < 0 || col < 0){
    return false;
  }
  if (board[rowColToIndex(board, row, col)] !== ' '){
    return false;
  }
  return true;
}

export {
  generateBoard,
  boardFromString,
  rowColToIndex,
  indexToRowCol,
  setBoardCell,
  algebraicToRowCol,
  placeLetter,
  getWinner,
  isBoardFull,
  isValidMove
};
