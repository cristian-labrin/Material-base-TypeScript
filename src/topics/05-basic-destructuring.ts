interface AudioPlayer {
    audioVolume : number;
    songDuration : number;
    song : string;
    details : Details;
}

interface Details {
    author : string;
    year : number;
}

const audioPlayer : AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Mess",
    details: {
        author: 'Ed Sheeran',
        year : 2015
    }
}

const song = 'New Song';

const { 
        song:anotherSong, 
        songDuration:duration,
        details
} = audioPlayer;

const {author:cantante} = details;

//console.log(anotherSong);
//console.log(duration);
//console.log(cantante);

const [p1, p2, p3] : string[] = ['Goku','Vegeta','Trunks'];


console.log('Personaje 3: ', p1);