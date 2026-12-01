'use strict';
const gardenAudio=(()=>{
  let ctx, muted=false;
  const music=new Audio('assets/funny-race.mp3');
  music.loop=true;
  music.volume=.32;
  function tone(note,delay,length,volume,type='sine'){
    if(!ctx||muted||ctx.state!=='running') return;
    const start=ctx.currentTime+delay, osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type=type;osc.frequency.value=440*2**((note-69)/12);
    gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.014);
    gain.gain.exponentialRampToValueAtTime(.0001,start+length);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+length+.01);
    osc.onended=()=>{osc.disconnect();gain.disconnect();};
  }
  function stop(){music.pause();}
  function play(restart=false){
    if(restart) music.currentTime=0;
    if(muted) return;
    const Context=window.AudioContext||window.webkitAudioContext;
    if(Context){
      ctx??=new Context();
      ctx.resume().catch(()=>{});
    }
    music.play().catch(()=>{});
  }
  function chime(notes){notes.forEach((note,i)=>tone(note,i*.09,.24,.10));}
  return {play,stop,chime,toggle(){muted=!muted;if(muted) stop();else play();return muted;}};
})();
