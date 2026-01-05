let song=document.getElementById("song");
let next=document.getElementById("next");
let back=document.getElementById("back");
let stop=document.getElementById("stop");
let album=document.getElementById("album");
let title=document.getElementById("title");
let singer=document.getElementById("singer");
let start=document.getElementById("start");
let g=document.getElementById("g");

stop.style.display="none";
g.style.display="none";
let allSongs=[
    {
        album:"one.jpg",
        singer:"Arjit singh",
        title:"Mera Mahoob",
        music:"one.mp3"
    },
        {
        album:"two.jpg",
        singer:"Badshah",
        title:"Matak Matak",
        music:"two.mp3"
    },
        {
        album:"three.jpg",
        singer:"Arjit singh",
        title:"Tum hi aana",
        music:"three.mp3"
    },
]

let i=0

function nextSong(){
    i++;
    if(i==allSongs.length){
        i=0;
    }
    playMusic();
}

function backSong(){
    i--;
    if(i<0){
        i=allSongs.length-1;
    }
    playMusic();
}

function playMusic(){
    song.src = `music/${allSongs[i].music}`;
    album.src=`images/${allSongs[i].album}`;
    title.innerText=`${allSongs[i].title}`;
    singer.innerText=`${allSongs[i].singer}`;
    song.play();
    start.style.display="none";
    g.style.display="block";
    stop.style.display="inline-block";
}

function stopMusic(){
    song.pause();
    g.style.display="none";
    start.style.display="inline-block";
    stop.style.display="none";
}