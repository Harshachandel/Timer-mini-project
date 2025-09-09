
        console.log("Timer script loaded.");

        let seconds = 0;
        let minutes = 0;
        let time;

        function formatTime(val) {
            return val < 10 ? `0${val}` : val;
        }

        function updateTimer() {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            document.querySelector('#showTime').innerHTML = `${formatTime(minutes)}:${formatTime(seconds)}`;
        }

        // Starting watch
        document.querySelector('#startBtn').addEventListener('click', () => {
            // Prevent multiple intervals from running at once
            if (!time) {
                time = setInterval(updateTimer, 1000);
            }
        });

        // Stop time
        document.querySelector('#stop-btn').addEventListener('click', () => {
            clearInterval(time);
            time = null; // Clear the interval ID
        });

        // Reset time
        document.querySelector('#reset-btn').addEventListener('click', () => {
            clearInterval(time);
            time = null;
            seconds = 0;
            minutes = 0;
            document.querySelector('#showTime').innerHTML = "00:00";
        });
