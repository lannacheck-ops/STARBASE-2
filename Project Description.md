# DESCRIPTION

STARBASE 2 is a continuation of the original STARBASE project I developed with Aliyah. The project explores how data collection and documentation can be presented in an unconventional way through an interactive game. Set within a fictional space company responsible for investigating and observing stars, players take on the role of employees whose job is to organize and verify astronomical information. Using incomplete datasets provided by astronauts, players must investigate the STARDEX, the company's star database, to identify the corresponding stars.

My motivation for developing a second version was to revisit ideas that Aliyah and I initially wanted to explore but couldn't fully implement due to time constraints. I also wanted to build upon the positive feedback we received during our original presentation and experiment with ways to make the gameplay more engaging. Rather than completely changing the premise, I wanted to preserve the original experience while introducing new features that would give players more reasons to interact with the game.

My main intentions were to introduce personal employee profiles, expand the gameplay through a second game mode, and create a stronger sense of competition between players. I also wanted to improve my programming structure by making the existing code more modular and flexible, allowing me to experiment with new functionalities without having to rewrite large portions of the original project.

# INSPIRATION

Since I kept the original premise of STARBASE, most of my visual and conceptual inspirations remained the same as those Aliyah and I explored during the first version. These included the terminal aesthetic of *Lethal Company* and the question-and-answer mechanics of *Krillion*. However, I wanted to introduce additional elements that would make the second version feel more like an interactive workplace environment.

One of my main inspirations for the employee leaderboard was the ranking systems found in many mobile games. I wanted STARBASE to feel more competitive and connected to other players, even though they might not be playing simultaneously. A visual leaderboard seemed like an effective way to establish an employee hierarchy and encourage players to complete more assignments to improve their rankings. I also wanted the personal employee profiles to reinforce the workplace concept by making players feel as though they were logging into an actual company account.

# RESOURCES AND PROCESS

To develop STARBASE 2, I continued using the Spacecatalog API to retrieve astronomical information and experimented with incorporating the NASA Images API to display star imagery in Reverse Mode. I also used MongoDB to store employee usernames and scores, allowing player progress to persist between sessions. For the development of the website and its interactive features, I worked with HTML, CSS, JavaScript and Python through Flask.

I also relied on online documentation and experimentation to understand how to connect these different technologies. In particular, finding a way to retrieve relevant star images from NASA required testing different search queries and adapting my original approach when searching by star name proved unsuccessful.

# EXPECTED OUTCOMES

Ultimately, I wanted STARBASE 2 to feel like a more complete and engaging experience while preserving the original concept. Through the addition of employee profiles, two game modes and a leaderboard, I hoped to create a stronger sense of progression, replayability and competition. I also wanted to make the interface more responsive through visual feedback and small animations that would help players understand their interactions.

Most importantly, I wanted to challenge myself to revisit an existing project, recognize its limitations and use my growing technical knowledge to improve it. 

# SCREENSHOT
<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/bedc369b-79f4-4dbc-b330-417dff904b1f" />

*Figure 1. Screenshot of The STARBASE log in page.*


<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/d7de6e42-d1e8-46ef-9498-60ab4ecd27f9" />

*Figure 2. Screenshot of The STARBASE log in page. Logging into the profile with the username.*

<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/3adab84b-207f-4025-b710-1d46512c7faf" />

*Figure 3. Screenshot of The STARBASE user home page. User has the option between the Normal game mode and the Reverse game mode.*

<img width="1917" height="877" alt="image" src="https://github.com/user-attachments/assets/c00d74f5-dec4-40c4-8538-68f6056c50fc" />

*Figure 4. Screenshot of The STARBASE Normal Mode Assignment Page with the Top Employee Leaderboard at the top right.*

<img width="471" height="307" alt="image" src="https://github.com/user-attachments/assets/f816fc6d-3d75-4be4-91ec-297307c9f41f" />

*Figure 5. Screenshot of a Close Up of the STARBASE Top Employee Leaderboard.*

<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/7ff3d28d-d116-45c3-b5f0-a8c481c459ff" />

*Figure 6. Screenshot of The STARBASE Reverse Mode Assignment Page with the Top Employee Leaderboard at the top right and the star image from the NASA API on the right.*





