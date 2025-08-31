'use strict';

class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        // DOM Elemente
        this.cells = document.querySelectorAll('.cell');
        this.status = document.getElementById('status');
        this.restartButton = document.getElementById('restart');
        
        // Event Listener
        this.cells.forEach(cell => {
            cell.addEventListener('click', () => this.handleCellClick(cell));
        });
        this.restartButton.addEventListener('click', () => this.restartGame());
        
        // Startmeldung
        this.updateStatus();
    }

    handleCellClick(cell) {
        const index = cell.getAttribute('data-index');
        
        // Prüfe ob Zug erlaubt ist
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        // Setze Spielstein
        this.board[index] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        
        // Prüfe auf Gewinner
        if (this.checkWinner()) {
            this.gameActive = false;
            this.status.textContent = `Spieler ${this.currentPlayer} hat gewonnen!`;
            return;
        }

        // Prüfe auf Unentschieden
        if (!this.board.includes('')) {
            this.gameActive = false;
            this.status.textContent = 'Unentschieden!';
            return;
        }

        // Nächster Spieler
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateStatus();
    }

    checkWinner() {
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontale
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertikale
            [0, 4, 8], [2, 4, 6]             // Diagonale
        ];

        return winConditions.some(condition => {
            return condition.every(index => {
                return this.board[index] === this.currentPlayer;
            });
        });
    }

    updateStatus() {
        this.status.textContent = `Spieler ${this.currentPlayer} ist am Zug`;
    }

    restartGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.cells.forEach(cell => cell.textContent = '');
        this.updateStatus();
    }
}

// Spiel starten wenn DOM geladen ist
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
