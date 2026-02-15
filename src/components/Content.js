import React from 'react';

function Content() {
  return (
    <main style={contentStyle}>
      <h2>The Story</h2>
      
      <p>
        Once upon a time, a hare made fun of a tortoise for being slow. The tortoise, 
        tired of the hare's boasting, challenged him to a race. The hare laughed at 
        this idea but accepted the challenge, thinking it would be an easy victory. 
        All the animals in the forest gathered to watch the race.
      </p>
      
      <p>
        When the race began, the hare quickly sprinted ahead, leaving the tortoise 
        far behind. Confident in his lead, the hare decided to take a nap under a 
        tree, thinking he had plenty of time. Meanwhile, the tortoise kept moving 
        forward slowly and steadily, never stopping or giving up.
      </p>
      
      <p>
        When the hare finally woke up, he was shocked to see the tortoise near the 
        finish line. He ran as fast as he could, but it was too late. The tortoise 
        crossed the finish line first and won the race. The hare learned a valuable 
        lesson that day about the dangers of overconfidence and underestimating others.
      </p>
    </main>
  );
}

const contentStyle = {
  backgroundColor: '#f9f9f9',
  padding: '30px',
  lineHeight: '1.8',
  fontSize: '18px'
};

export default Content;