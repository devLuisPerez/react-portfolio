import { useEffect, useRef } from 'react';

const ALIEN = '⌬⌭⌮⌯⌰⌱⌲⌳⌴⌵⌶⌷⌸⌹⌺⌻⌼⌽⌾⌿⍀⍁⍂⍃⍄⍅⍆⍇⍈⍉⍊⍋⍌⍍⍎⍏⍐⍑⍒⍓⍔⍕⍖⍗⍘⍙⍚⍛⍜⍝⍞⍟⍠⍡⍢⍣⍤⍥⍦⍧⍨⍩⍪⍫⍬⍭⍮⍯⍰ᚠᚢᚣᚤᚦᚧᚨᚩᚪᚫᚬᚭᚮᚯᚰᚱᚲᚳᚴᚵᚶᚷᚸᚹᚺᚻᚼᚽᚾᚿᛀᛁᛂᛃᛄᛅᛆᛇᛈᛉᛊᛋᛌᛍᛎᛏᛐᛑᛒᛓ';

function randChar() {
  return ALIEN[Math.floor(Math.random() * ALIEN.length)];
}

function randString(len: number) {
  return Array.from({ length: len }, () => randChar()).join('');
}

function randLen() {
  return Math.floor(Math.random() * 40) + 35;
}

export function useAlienTypewriter(typeSpeed = 120, eraseSpeed = 60, pauseMs = 1200) {
  const targetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let killed = false;

    const delay = (ms: number) =>
      new Promise<void>((res) => setTimeout(res, ms));

    async function loop() {
      while (!killed) {
        const target = randString(randLen());

        for (let i = 1; i <= target.length; i++) {
          if (killed) return;
          if (targetRef.current) targetRef.current.textContent = target.slice(0, i);
          await delay(typeSpeed);
        }

        await delay(pauseMs);

        for (let i = target.length - 1; i >= 0; i--) {
          if (killed) return;
          if (targetRef.current) targetRef.current.textContent = target.slice(0, i);
          await delay(eraseSpeed);
        }

        await delay(pauseMs / 2);
      }
    }

    loop();
    return () => { killed = true; };
  }, [typeSpeed, eraseSpeed, pauseMs]);

  return targetRef;
}
