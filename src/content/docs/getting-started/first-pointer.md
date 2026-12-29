---
title: Your first pointer
description: Save a pointer to the score of a practice program and find it again after a restart.
---

In this short tutorial you find a score, save a pointer to it, restart the
program and check that the pointer still finds it. Do
[Your first memory scan](/getting-started/first-memory-scan/) first.

## 1. Make the practice program

The program from the first scan keeps its score in a local variable, which a
pointer usually cannot reach. This one keeps it in memory the program sets aside
while running (the **heap**), and reaches it from a **global** variable, which has
a fixed place in the program. Many real programs are built like that. Save this
as `pointer-practice.cpp`:

```cpp
#include <iostream>
#include <string>

// The score lives on the heap, two steps from a global:
//   game -> Game::player -> Player::score
// volatile keeps each step in memory when the compiler optimises.
struct Player {
  char name[32] = "PRACTICE PLAYER ONE";
  volatile int score = 5000;
};

struct Game {
  Player* volatile player = new Player;
};

Game* volatile game = nullptr;  // a global: a saved pointer can start here

int main() {
  game = new Game;
  std::string line;
  while (true) {
    std::cout << "Score: " << game->player->score << "  (type a new score, then press Enter)\n";
    if (!std::getline(std::cin, line)) break;
    try {
      game->player->score = std::stoi(line);
    } catch (...) {
      // Not a number: keep the old score.
    }
  }
}
```

Build and run it:

```powershell
clang++ -static -O2 pointer-practice.cpp -o pointer-practice.exe
.\pointer-practice.exe
```

With MSVC, use `cl /EHsc /O2 pointer-practice.cpp` in a developer shell instead.

## 2. Find the score

1. Start MemoryLab **normally** and stay in **Simple** mode.
2. Select `pointer-practice.exe`, then **Scan this process's memory**.
3. Type `5000` and select **First scan**.
4. In the practice program, type `6250` and press <kbd>Enter</kbd>. In
   MemoryLab, enter `6250` and select **Narrow down**.
5. Repeat with other numbers until one result is left.

## 3. Save a pointer

1. Select **Make pointer** on the result's row. The search starts at once.
2. When it says **Found it. Give it a name and save it.**, type `Score` as the
   **Name**.
3. Select **Save pointer**, then **Show my pointers**.

The **Pointers** view shows **Value now** with your score. The pointer is marked
**Not checked yet**, and can only be checked after the program restarts.

## 4. Restart and check

1. Close the practice program and run `.\pointer-practice.exe` again. The score
   is back at 5000, and is probably at a different address.
2. Type `7777` and press <kbd>Enter</kbd>, so that the right value is easy to
   recognise.
3. Look at **Score** in the **Pointers** view.

You will see one of these:

| What Score shows | What to do |
| --- | --- |
| **Value now 7777** | Type another number and check that it follows. Then select **Yes, it's right**. |
| **This pointer is not sure where the value is. Which one is right?** | Select **This is the right one** beside `7777`. |
| Another value | Select **No, it's wrong**, then **This is the right one** beside `7777`. |
| **Not found right now**, or no candidate shows `7777` | Select **Find it with the scanner**, scan for `7777` and narrow down as in [Find the score](#2-find-the-score), select **Make pointer** and then **This is Score**. |

Each of these ends with the pointer marked **Checked after a restart**. (A
pointer can later read [Not sure right now](/user-guide/pointers/#not-sure-right-now)
if few of its paths work.) A wrong value
or being asked to choose is common after the first restart, even with a program this
small: some of the saved paths only worked by chance, and they can even outnumber the
right ones. Your answer keeps only those that lead to the right place.

## 5. Test it again

If you had to choose or repair it, restart the practice program once more and
repeat step 4. A pointer has proved itself only when it shows the right value
after a restart without your help. Even then, rebuilding or updating the program
can break it.

## 6. Freeze it (optional)

1. On the **Score** card, leave **Value shown** empty, select **Freeze** and
   confirm with **Freeze value**.
2. In the practice program, type `1` and press <kbd>Enter</kbd>, then press
   <kbd>Enter</kbd> again. The second line shows the frozen score. The first may
   still show `1`, because the program printed before MemoryLab put the value
   back.
3. Select **Freeze** again to turn it off **before** closing the program.

A freeze stays at the address it was turned on at. It does not follow the pointer
if the value moves.

Next: the [pointers guide](/user-guide/pointers/).
