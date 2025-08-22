var quotes = [
    { 
     'quote': 'So many books, so little time.',
     'author': 'Frank Zappa'
    },
    { 
     'quote': 'Two things are infinite: the universe and human stupidity; and I am not sure about the universe.',
     'author': 'Albert Einstein'
    },
    { 
     'quote': 'Live as if you were to die tomorrow. Learn as if you were to live forever.',
     'author': 'Mahatma Gandhi'
    },
    { 
     'quote': 'Here\'s to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently. They\'re not fond of rules. And they have no respect for the status quo. You can quote them, disagree with them, glorify or vilify them. About the only thing you cann\'t do is ignore them. Because they change things. They push the human race forward. And while some may see them as the crazy ones, we see genius. Because the people who are crazy enough to think they can change the world, are the ones who do.',
     'author': 'Steve Jobs'
    },
    { 
     'quote': 'I am so clever that sometimes I don\'t understand a single word of what I am saying.',
     'author': 'Oscar Wilde, The Happy Prince and Other Stories'
    },
    { 
     'quote': 'To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.',
     'author': 'Ralph Waldo Emerson'
    },
];

function generateQuote(){
    var random = Math.floor(Math.random()*quotes.length);
    document.querySelector('#quote').textContent = `\"${quotes[random].quote}\"`;
    document.querySelector('#author').textContent = `--${quotes[random].author}`;
}