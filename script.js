// ================= FLAGS =================
let isRunning = false;
let isPaused = false;
let shouldStop = false;

// ================= CONTROL =================
function pauseExecution() {
    isPaused = true;
}

function resumeExecution() {
    isPaused = false;
}

function stopExecution() {
    shouldStop = true;
    isRunning = false;
}

// ================= UTIL =================
async function sleep() {
    const speed = document.getElementById("speedSlider").value;

    while (isPaused) {
        await new Promise(r => setTimeout(r, 50));
    }

    if (shouldStop) throw "STOP";

    return new Promise(r => setTimeout(r, speed));
}

function updateInfo(name, complexity) {
    document.getElementById("algoName").innerText = "Algorithm: " + name;
    document.getElementById("timeComplexity").innerText = "Time: " + complexity;
}

// ================= SORTING =================
let array = [];

function generateArray() {
    stopExecution();

    const container = document.getElementById("array");
    container.innerHTML = "";
    array = [];

    for (let i = 0; i < 30; i++) {
        let val = Math.floor(Math.random() * 200);
        array.push(val);

        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = val + "px";
        container.appendChild(bar);
    }
}

// BUBBLE
async function bubbleSort() {
    if (isRunning) return;
    isRunning = true; shouldStop = false; isPaused = false;

    try {
        updateInfo("Bubble Sort", "O(n²)");
        const bars = document.getElementsByClassName("bar");

        for (let i = 0; i < array.length; i++) {
            for (let j = 0; j < array.length - i - 1; j++) {

                bars[j].style.background = "red";
                bars[j+1].style.background = "red";

                await sleep();

                if (array[j] > array[j+1]) {
                    [array[j], array[j+1]] = [array[j+1], array[j]];
                    bars[j].style.height = array[j] + "px";
                    bars[j+1].style.height = array[j+1] + "px";
                }

                bars[j].style.background = "blue";
                bars[j+1].style.background = "blue";
            }
        }
    } catch {}

    isRunning = false;
}

// MERGE
async function mergeSortStart() {
    if (isRunning) return;
    isRunning = true; shouldStop = false;

    try {
        updateInfo("Merge Sort", "O(n log n)");
        await mergeSort(0, array.length - 1);
    } catch {}

    isRunning = false;
}

async function mergeSort(l, r) {
    if (l >= r) return;

    let m = Math.floor((l + r) / 2);
    await mergeSort(l, m);
    await mergeSort(m+1, r);
    await merge(l, m, r);
}

async function merge(l, m, r) {
    let left = array.slice(l, m+1);
    let right = array.slice(m+1, r+1);

    let i = 0, j = 0, k = l;
    const bars = document.getElementsByClassName("bar");

    while (i < left.length && j < right.length) {
        await sleep();

        if (left[i] <= right[j]) {
            array[k] = left[i++];
        } else {
            array[k] = right[j++];
        }

        bars[k].style.height = array[k] + "px";
        k++;
    }

    while (i < left.length) {
        array[k] = left[i++];
        bars[k].style.height = array[k] + "px";
        k++;
        await sleep();
    }

    while (j < right.length) {
        array[k] = right[j++];
        bars[k].style.height = array[k] + "px";
        k++;
        await sleep();
    }
}

// QUICK
async function quickSortStart() {
    if (isRunning) return;
    isRunning = true; shouldStop = false;

    try {
        updateInfo("Quick Sort", "Avg O(n log n)");
        await quickSort(0, array.length - 1);
    } catch {}

    isRunning = false;
}

async function quickSort(l, r) {
    if (l >= r) return;

    let p = await partition(l, r);
    await quickSort(l, p-1);
    await quickSort(p+1, r);
}

async function partition(l, r) {
    let pivot = array[r];
    const bars = document.getElementsByClassName("bar");

    bars[r].style.background = "orange";
    let i = l - 1;

    for (let j = l; j < r; j++) {
        await sleep();

        if (array[j] < pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
            bars[i].style.height = array[i] + "px";
            bars[j].style.height = array[j] + "px";
        }
    }

    [array[i+1], array[r]] = [array[r], array[i+1]];
    bars[i+1].style.height = array[i+1] + "px";
    bars[r].style.background = "blue";

    return i+1;
}

// ================= GRID =================
let grid = [];

function createGrid() {
    stopExecution();

    const container = document.getElementById("grid");
    container.innerHTML = "";
    grid = [];

    for (let i = 0; i < 20; i++) {
        let row = [];
        for (let j = 0; j < 20; j++) {
            let cell = document.createElement("div");
            cell.classList.add("cell");

            if (i === 0 && j === 0) cell.classList.add("start");
            if (i === 19 && j === 19) cell.classList.add("end");

            cell.onclick = () => cell.classList.toggle("wall");

            container.appendChild(cell);
            row.push(cell);
        }
        grid.push(row);
    }
}

// BFS
async function runBFS() {
    if (isRunning) return;
    isRunning = true; shouldStop = false;

    try {
        let q = [[0,0]];
        let vis = new Set();

        while (q.length) {
            let [x,y] = q.shift();
            let key = x+","+y;
            if (vis.has(key)) continue;
            vis.add(key);

            grid[x][y].classList.add("visited");
            await sleep();

            if (x===19 && y===19) break;

            [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
                let nx=x+dx, ny=y+dy;
                if(nx>=0&&ny>=0&&nx<20&&ny<20){
                    if(!grid[nx][ny].classList.contains("wall")){
                        q.push([nx,ny]);
                    }
                }
            });
        }
    } catch {}

    isRunning = false;
}

// DFS
async function runDFS() {
    if (isRunning) return;
    isRunning = true; shouldStop = false;

    try {
        let st = [[0,0]];
        let vis = new Set();

        while (st.length) {
            let [x,y] = st.pop();
            let key = x+","+y;
            if (vis.has(key)) continue;
            vis.add(key);

            grid[x][y].classList.add("visited");
            await sleep();

            if (x===19 && y===19) break;

            [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
                let nx=x+dx, ny=y+dy;
                if(nx>=0&&ny>=0&&nx<20&&ny<20){
                    if(!grid[nx][ny].classList.contains("wall")){
                        st.push([nx,ny]);
                    }
                }
            });
        }
    } catch {}

    isRunning = false;
}

// DIJKSTRA
async function runDijkstra() {
    if (isRunning) return;
    isRunning = true; shouldStop = false;

    try {
        updateInfo("Dijkstra", "O(V²)");

        let dist = Array(20).fill(0).map(()=>Array(20).fill(Infinity));
        let vis = new Set();

        dist[0][0] = 0;

        while (true) {
            let min = Infinity, node = null;

            for (let i=0;i<20;i++){
                for (let j=0;j<20;j++){
                    if (!vis.has(i+","+j) && dist[i][j] < min) {
                        min = dist[i][j];
                        node = [i,j];
                    }
                }
            }

            if (!node) break;

            let [x,y] = node;
            vis.add(x+","+y);

            grid[x][y].classList.add("visited");
            await sleep();

            if (x===19 && y===19) break;

            [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
                let nx=x+dx, ny=y+dy;
                if(nx>=0&&ny>=0&&nx<20&&ny<20){
                    if(!grid[nx][ny].classList.contains("wall")){
                        dist[nx][ny] = Math.min(dist[nx][ny], dist[x][y]+1);
                    }
                }
            });
        }
    } catch {}

    isRunning = false;
}