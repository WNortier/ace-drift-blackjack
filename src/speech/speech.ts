export const handleSpeech = () => {
    const voices = speechSynthesis.getVoices();
    // console.log(voices, 'VOICES')
    const selectedVoice = voices.find(voice => voice.name === 'Arthur');
    const statement = "Why is 6 afraid of 7? Well... lets be frank, 13 isn't a very good hand"
    let utterance = new SpeechSynthesisUtterance('Blackjack!');
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }
    speechSynthesis.speak(utterance);
};