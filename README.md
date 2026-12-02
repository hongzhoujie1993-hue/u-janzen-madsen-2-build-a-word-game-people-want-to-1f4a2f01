# u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hongzhoujie1993-hue/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hongzhoujie1993-hue/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# The Great Vowel Heist

A small word game: someone stole every vowel from the secret word, and you have to buy them back from the fence — one vault at a time — before the word escapes.

## The wordplay

The twist is not guessing letters, it is **buying** them. Every vowel has a price (A and E are cheap at 1 coin, I and O cost 2, U costs 3), and you only get 12 coins per word. A cracked word scores **100 + 10 × coins left**, so every coin you do not spend is worth 10 points. That turns each word into a little economy puzzle: is it worth 3 coins to test a U, or do you gamble on the cheap vowels first and let the clue do the work? A wrong buy costs the price *and* a strike, and three strikes lose the word outright — so blind buying is punished and the clue actually matters.

Two escape hatches keep a stuck word moving: **Solve it** lets you type the whole word for a +50 bonus (a wrong guess costs 20 points and a strike), and **Peek** reveals one random vowel for −15 points, once per word.

## Rules

- Each game is **8 words**, drawn from a built-in list of 80 everyday English words (4–10 letters), each with a one-line clue.
- Consonants are shown. Every vowel is a locked vault marked `?`.
- Click a vault, then buy a vowel from the fence: A = 1 coin, E = 1, I = 2, O = 2, U = 3. A correct vowel locks in green; a wrong vowel costs its price and a strike.
- **3 strikes** and the word escapes — no points for it.
- **Solve it:** type the whole word for **+50 bonus**; a wrong guess costs **20 points** and a strike.
- **Peek** (once per word) reveals one random vowel for **−15 points**.
- A cracked word scores **100 + 10 × coins left** (+50 if solved whole).

## Controls

- Mouse: click a vault, then click a vowel. Type in the solve box and press **Solve it!** (or Enter).
- Keyboard: **← →** pick a vault, **A / E / I / O / U** buy that vowel for the picked vault, **Enter** submits a solve guess.

## End of game

The loot screen shows total score, words cracked (out of 8), vowel accuracy (correct buys out of all buys), best streak, coins unspent, and the list of cracked words — escaped words are marked too. **Play again** shuffles a fresh deck of 8.

## Run it

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4edpfpxq&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
