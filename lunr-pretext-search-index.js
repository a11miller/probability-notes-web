var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "sec-counting-methods",
  "level": "1",
  "url": "sec-counting-methods.html",
  "type": "Section",
  "number": "1",
  "title": "Counting Methods",
  "body": " Counting Methods   The Fundamental Counting Principle  Let's start with a simple example.   An Ice Cream Shop   You visit an ice cream shop that has 10 flavors available. There are also 3 different cones to choose from. How many different flavor and cone pairings can you order?    Once you have selected a flavor, you have 3 cones to choose from, and those 3 cone options are available for each of the 10 flavors. We can organize this with the slot method : make one slot for each choice to be made, record the number of options for each slot, and multiply.    Choice to make Ice cream flavor Cone  Number of options 10 3   Multiplying the slots gives total options to pick from!    This is an example of the Fundamental Counting Principle.   The Fundamental Counting Principle   The Fundamental Counting Principle (FCP) states: if you can choose one item from a group of items and a second item from a group of items, then the total number of two-item choices is . Further, the number of ways a series of successive things can occur is found by multiplying the number of ways each thing can occur.     Rhode Island License Plates   In Rhode Island, a common license plate scheme is two letters followed by three digits (0 through 9). How many plates are possible?    There are 26 options for each letter and 10 options for each digit.    Choice to make Letter Letter Digit Digit Digit  Number of options 26 26 10 10 10   By the FCP,      You Try: Options for a New Car   You are purchasing a new car! You have already chosen the make and model, but there are some additional options. The dealer offers six color options, four wheel options, a gas or hybrid motor, and an automatic or manual transmission. In how many ways can your new car be purchased with regard to these options?    Use the slot method, with one slot for each option to be chosen.    Choice to make Color Wheels Motor Transmission  Number of options 6 4 2 2   By the FCP, . Even after choosing the make and model, there are still 96 ways to customize the vehicle!     You Try: Product Codes   A company places a 6-symbol code on its products. The code consists of four digits, the first of which must be a 5, followed by two letters, the first of which cannot be a vowel (a, e, i, o, u). How many codes are possible?    Apply the FCP while respecting the restrictions. The first digit has only 1 option (it must be a 5), and the first letter has options (no vowels).    Choice to make Digit (only 5) Digit Digit Digit Letter (no vowel) Letter  Number of options 1 10 10 10 21 26          Factorials   Finishing Orders in an F1 Race   Auto racing, and in particular Formula 1 (F1), has become a popular sport in the United States, largely due to the Netflix documentary series Drive to Survive . An F1 race has a field of 20 drivers. Assuming there are no ties, in how many different orders can the drivers finish the race?    There are 20 drivers who could finish first, then 19 remaining drivers for second, 18 for third, and so on, down to 1 driver for last place. By the FCP we need which is over 2 quintillion, a 2 followed by eighteen zeros!    This is tedious to calculate by hand, even for a smaller product like . Instead, we use factorial notation.   Factorial   The factorial of a natural number , written , is the product of the number and every natural number less than :     Using this notation, the number of finishing orders in is , which is over 2 quintillion.   Evaluating a Factorial   Evaluate .          Factorials on a Calculator  Try entering a factorial into your calculator or into the Desmos online graphing calculator.    Zero Factorial  By definition, .   We can also use the definition of a factorial to simplify expressions.   Simplifying a Quotient of Factorials   Simplify .    Write out both factorials. The factors appear in both the numerator and the denominator, and together they make , so they divide out:      You Try: Simplifying Factorials   Simplify .    The factors divide out, leaving       Permutations  The Fundamental Counting Principle is actually a special case of what is called a permutation. In each example so far, every available choice was used, but this is not always the case! Consider the F1 example again: spectators are often only interested in who finishes first, second, and third.   The Top Three Finishers   A race has 20 drivers and no ties. In how many ways can the top 3 finish?    Use the slot method with one slot for each of the top three places.    Choice to be made 1st place 2nd place 3rd place  Number of options 20 19 18   So there are ways for the top three to finish. We can also write this product with factorial notation, dividing out the 17 drivers we do not need: This is called a permutation , and it is read the number of permutations of 20 drivers taken 3 at a time.      Permutation   A permutation is an ordered arrangement of items that occurs when  no item is used more than once, and  the order makes a difference.    A permutation of items taken at a time is given by      You Try: Scheduling Comedians   The Comedy Store in Hollywood is arguably the most famous comedy club in the United States. Suppose the club has six comedians ready to perform, but only four spots on the schedule. In how many ways can the club schedule four of them to perform?    The order of the performers matters, so this is a permutation with and : There are 360 ways to have a permutation of 6 comedians taken 4 at a time.      Combinations  Consider the following two scenarios.   A corporation will elect new members to its seven-person board of directors. There are ten people applying to be on the board.    Another corporation already has its board of directors (seven people). In how many ways can they elect a president, vice president, treasurer, and secretary?     Take a moment and try to determine the major difference between these two problems.  The key is the importance of particular positions: being on the board versus having a position on the board. Put yourself in the shoes of scenario (a). If you are selected to be on the board first, does it make any difference if you were selected seventh instead? No, since both the first person and the seventh person selected serve on the board.  However, as soon as we assign particular positions to board members, the order of selection makes a difference. We say that order does not matter in scenario (a) and order does matter in scenario (b). Scenario (b) is a permutation, while scenario (a) is what we call a combination of seven people chosen from ten.   Combination   A combination of items occurs when  the items are selected from the same group,  no item is used more than once, and  the order of the items makes no difference.    A combination of items taken at a time is given by     Notice what is special about the combination formula: If we have items and want of them, there are times as many arrangements when order matters as when order does not matter. The combination formula simply divides out the different orders of the items.   You Try: Electing a Board of Directors   Return to scenario (a). In how many ways can the corporation elect seven of the ten applicants to its board of directors?    Order does not matter here, so we apply the combination formula with and : There are 120 ways for the corporation to form a seven-person board from ten applicants.     How Many Powerball Tickets Are Possible?   To play Powerball, you  choose five numbers from 1 to 69 (no repeats), and then  choose one Powerball number from 1 to 26, which can repeat one of the first five.  This creates a six-number game slip. There are multiple ways to win, but to win the jackpot you must match all five numbers and the Powerball. How many different game slips are possible?    Take a moment to think: is this a permutation or a combination? The answer is a little tricky. Suppose you choose 25, 2, 11, 19, and 62, and then choose 13 for the Powerball. Once you submit your game slip, the first five numbers are put in order for you, so the order of your selection does not matter.   Five numbers: the number of ways to choose the first five numbers is a combination of five items chosen from sixty-nine, with and :    The Powerball number: for every way to choose the five numbers, there are still 26 ways to choose the Powerball number. Applying the FCP,   So the answer to the guessing question at the start of these notes is about 292 million: far more than 69 million, but well short of billions.     You Try: Permutation or Combination?   For each scenario, decide whether order matters, then solve using the appropriate method.   Of 12 possible books, you plan to take 4 with you on vacation. How many different collections of 4 books can you take?    Fifty people purchase raffle tickets, and three winning tickets are selected at random. If the first-place prize is $1,000, second place is $500, and third place is $100, in how many different ways can the prizes be awarded?    In December 2011, the U.S. Senate consisted of 51 Democrats, 47 Republicans, and 2 Independents. How many distinct 5-person committees can be formed if each committee must have 3 Democrats and 2 Republicans?          The order of the books does not matter, so this is a combination of 4 books chosen from 12:     The order in which the tickets are drawn matters, since each place has a different prize:     When members are selected for a committee, order does not matter (unless there are committee positions or assignments). We need a combination of 3 Democrats from 51 and a combination of 2 Republicans from 47. Each choice of Democrats can be paired with each choice of Republicans, so we apply the FCP:         "
},
{
  "id": "ex-ice-cream",
  "level": "2",
  "url": "sec-counting-methods.html#ex-ice-cream",
  "type": "Example",
  "number": "1.1",
  "title": "An Ice Cream Shop.",
  "body": " An Ice Cream Shop   You visit an ice cream shop that has 10 flavors available. There are also 3 different cones to choose from. How many different flavor and cone pairings can you order?    Once you have selected a flavor, you have 3 cones to choose from, and those 3 cone options are available for each of the 10 flavors. We can organize this with the slot method : make one slot for each choice to be made, record the number of options for each slot, and multiply.    Choice to make Ice cream flavor Cone  Number of options 10 3   Multiplying the slots gives total options to pick from!   "
},
{
  "id": "def-fcp",
  "level": "2",
  "url": "sec-counting-methods.html#def-fcp",
  "type": "Definition",
  "number": "1.2",
  "title": "The Fundamental Counting Principle.",
  "body": " The Fundamental Counting Principle   The Fundamental Counting Principle (FCP) states: if you can choose one item from a group of items and a second item from a group of items, then the total number of two-item choices is . Further, the number of ways a series of successive things can occur is found by multiplying the number of ways each thing can occur.   "
},
{
  "id": "ex-license-plates",
  "level": "2",
  "url": "sec-counting-methods.html#ex-license-plates",
  "type": "Example",
  "number": "1.3",
  "title": "Rhode Island License Plates.",
  "body": " Rhode Island License Plates   In Rhode Island, a common license plate scheme is two letters followed by three digits (0 through 9). How many plates are possible?    There are 26 options for each letter and 10 options for each digit.    Choice to make Letter Letter Digit Digit Digit  Number of options 26 26 10 10 10   By the FCP,    "
},
{
  "id": "yt-new-car",
  "level": "2",
  "url": "sec-counting-methods.html#yt-new-car",
  "type": "Checkpoint",
  "number": "1.4",
  "title": "You Try: Options for a New Car.",
  "body": " You Try: Options for a New Car   You are purchasing a new car! You have already chosen the make and model, but there are some additional options. The dealer offers six color options, four wheel options, a gas or hybrid motor, and an automatic or manual transmission. In how many ways can your new car be purchased with regard to these options?    Use the slot method, with one slot for each option to be chosen.    Choice to make Color Wheels Motor Transmission  Number of options 6 4 2 2   By the FCP, . Even after choosing the make and model, there are still 96 ways to customize the vehicle!   "
},
{
  "id": "yt-product-codes",
  "level": "2",
  "url": "sec-counting-methods.html#yt-product-codes",
  "type": "Checkpoint",
  "number": "1.5",
  "title": "You Try: Product Codes.",
  "body": " You Try: Product Codes   A company places a 6-symbol code on its products. The code consists of four digits, the first of which must be a 5, followed by two letters, the first of which cannot be a vowel (a, e, i, o, u). How many codes are possible?    Apply the FCP while respecting the restrictions. The first digit has only 1 option (it must be a 5), and the first letter has options (no vowels).    Choice to make Digit (only 5) Digit Digit Digit Letter (no vowel) Letter  Number of options 1 10 10 10 21 26       "
},
{
  "id": "ex-f1-finish",
  "level": "2",
  "url": "sec-counting-methods.html#ex-f1-finish",
  "type": "Example",
  "number": "1.6",
  "title": "Finishing Orders in an F1 Race.",
  "body": " Finishing Orders in an F1 Race   Auto racing, and in particular Formula 1 (F1), has become a popular sport in the United States, largely due to the Netflix documentary series Drive to Survive . An F1 race has a field of 20 drivers. Assuming there are no ties, in how many different orders can the drivers finish the race?    There are 20 drivers who could finish first, then 19 remaining drivers for second, 18 for third, and so on, down to 1 driver for last place. By the FCP we need which is over 2 quintillion, a 2 followed by eighteen zeros!   "
},
{
  "id": "def-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#def-factorial",
  "type": "Definition",
  "number": "1.7",
  "title": "Factorial.",
  "body": " Factorial   The factorial of a natural number , written , is the product of the number and every natural number less than :    "
},
{
  "id": "ex-eight-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#ex-eight-factorial",
  "type": "Example",
  "number": "1.8",
  "title": "Evaluating a Factorial.",
  "body": " Evaluating a Factorial   Evaluate .        "
},
{
  "id": "tech-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#tech-factorial",
  "type": "Technology",
  "number": "1.9",
  "title": "Factorials on a Calculator.",
  "body": " Factorials on a Calculator  Try entering a factorial into your calculator or into the Desmos online graphing calculator.  "
},
{
  "id": "rem-zero-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#rem-zero-factorial",
  "type": "Remark",
  "number": "1.10",
  "title": "Zero Factorial.",
  "body": " Zero Factorial  By definition, .  "
},
{
  "id": "ex-simplify-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#ex-simplify-factorial",
  "type": "Example",
  "number": "1.11",
  "title": "Simplifying a Quotient of Factorials.",
  "body": " Simplifying a Quotient of Factorials   Simplify .    Write out both factorials. The factors appear in both the numerator and the denominator, and together they make , so they divide out:    "
},
{
  "id": "yt-simplify-factorial",
  "level": "2",
  "url": "sec-counting-methods.html#yt-simplify-factorial",
  "type": "Checkpoint",
  "number": "1.12",
  "title": "You Try: Simplifying Factorials.",
  "body": " You Try: Simplifying Factorials   Simplify .    The factors divide out, leaving    "
},
{
  "id": "ex-f1-top-three",
  "level": "2",
  "url": "sec-counting-methods.html#ex-f1-top-three",
  "type": "Example",
  "number": "1.13",
  "title": "The Top Three Finishers.",
  "body": " The Top Three Finishers   A race has 20 drivers and no ties. In how many ways can the top 3 finish?    Use the slot method with one slot for each of the top three places.    Choice to be made 1st place 2nd place 3rd place  Number of options 20 19 18   So there are ways for the top three to finish. We can also write this product with factorial notation, dividing out the 17 drivers we do not need: This is called a permutation , and it is read the number of permutations of 20 drivers taken 3 at a time.    "
},
{
  "id": "def-permutation",
  "level": "2",
  "url": "sec-counting-methods.html#def-permutation",
  "type": "Definition",
  "number": "1.14",
  "title": "Permutation.",
  "body": " Permutation   A permutation is an ordered arrangement of items that occurs when  no item is used more than once, and  the order makes a difference.    A permutation of items taken at a time is given by    "
},
{
  "id": "yt-comedy-club",
  "level": "2",
  "url": "sec-counting-methods.html#yt-comedy-club",
  "type": "Checkpoint",
  "number": "1.15",
  "title": "You Try: Scheduling Comedians.",
  "body": " You Try: Scheduling Comedians   The Comedy Store in Hollywood is arguably the most famous comedy club in the United States. Suppose the club has six comedians ready to perform, but only four spots on the schedule. In how many ways can the club schedule four of them to perform?    The order of the performers matters, so this is a permutation with and : There are 360 ways to have a permutation of 6 comedians taken 4 at a time.   "
},
{
  "id": "def-combination",
  "level": "2",
  "url": "sec-counting-methods.html#def-combination",
  "type": "Definition",
  "number": "1.16",
  "title": "Combination.",
  "body": " Combination   A combination of items occurs when  the items are selected from the same group,  no item is used more than once, and  the order of the items makes no difference.    A combination of items taken at a time is given by    "
},
{
  "id": "yt-board-of-directors",
  "level": "2",
  "url": "sec-counting-methods.html#yt-board-of-directors",
  "type": "Checkpoint",
  "number": "1.17",
  "title": "You Try: Electing a Board of Directors.",
  "body": " You Try: Electing a Board of Directors   Return to scenario (a). In how many ways can the corporation elect seven of the ten applicants to its board of directors?    Order does not matter here, so we apply the combination formula with and : There are 120 ways for the corporation to form a seven-person board from ten applicants.   "
},
{
  "id": "ex-powerball-tickets",
  "level": "2",
  "url": "sec-counting-methods.html#ex-powerball-tickets",
  "type": "Example",
  "number": "1.18",
  "title": "How Many Powerball Tickets Are Possible?",
  "body": " How Many Powerball Tickets Are Possible?   To play Powerball, you  choose five numbers from 1 to 69 (no repeats), and then  choose one Powerball number from 1 to 26, which can repeat one of the first five.  This creates a six-number game slip. There are multiple ways to win, but to win the jackpot you must match all five numbers and the Powerball. How many different game slips are possible?    Take a moment to think: is this a permutation or a combination? The answer is a little tricky. Suppose you choose 25, 2, 11, 19, and 62, and then choose 13 for the Powerball. Once you submit your game slip, the first five numbers are put in order for you, so the order of your selection does not matter.   Five numbers: the number of ways to choose the first five numbers is a combination of five items chosen from sixty-nine, with and :    The Powerball number: for every way to choose the five numbers, there are still 26 ways to choose the Powerball number. Applying the FCP,   So the answer to the guessing question at the start of these notes is about 292 million: far more than 69 million, but well short of billions.   "
},
{
  "id": "yt-choose-method",
  "level": "2",
  "url": "sec-counting-methods.html#yt-choose-method",
  "type": "Checkpoint",
  "number": "1.19",
  "title": "You Try: Permutation or Combination?",
  "body": " You Try: Permutation or Combination?   For each scenario, decide whether order matters, then solve using the appropriate method.   Of 12 possible books, you plan to take 4 with you on vacation. How many different collections of 4 books can you take?    Fifty people purchase raffle tickets, and three winning tickets are selected at random. If the first-place prize is $1,000, second place is $500, and third place is $100, in how many different ways can the prizes be awarded?    In December 2011, the U.S. Senate consisted of 51 Democrats, 47 Republicans, and 2 Independents. How many distinct 5-person committees can be formed if each committee must have 3 Democrats and 2 Republicans?          The order of the books does not matter, so this is a combination of 4 books chosen from 12:     The order in which the tickets are drawn matters, since each place has a different prize:     When members are selected for a committee, order does not matter (unless there are committee positions or assignments). We need a combination of 3 Democrats from 51 and a combination of 2 Republicans from 47. Each choice of Democrats can be paired with each choice of Republicans, so we apply the FCP:       "
},
{
  "id": "sec-intro-probability",
  "level": "1",
  "url": "sec-intro-probability.html",
  "type": "Section",
  "number": "2",
  "title": "Introduction to Probability",
  "body": " Introduction to Probability   A natural question after counting the possible Powerball game slips is: what are my chances of winning the jackpot? From , there are 292,201,338 possible tickets to play, and only 1 jackpot ticket.  Let be the event of winning the jackpot. Then the probability of , written and read the probability of , is This is the probability written as a decimal. As a percent chance, it is about . That is very slim!    Experiments, Outcomes, and Events  Let's look at a simpler question so that we can define some terminology. Suppose you roll a fair six-sided die. What is the probability of rolling a four?   Experiment   An experiment is any activity that has an observable outcome.    The outcomes of rolling a single die are the values 1 through 6.   Sample Space   The set of all possible outcomes of an experiment is the sample space .     Event   An event is one or more outcomes of an experiment.  Note: an event always comes from the sample space.     Theoretical Probability   The theoretical probability of an event is      Rolling a Four   A fair six-sided die is rolled once. What is the probability of rolling a four?    To calculate we need the sample space and the event: There are 6 outcomes in the sample space and 1 way to roll a four, so      You Try: Rolling a Single Die   Roll a single fair six-sided die. List out each event space, then calculate the probability of rolling  an even number.  a number less than 5.      For each part, the sample space is still .    , so .     , so .       Given any experiment and an event , what are all possible values for ? That is, what is the range of values for ?  Since the outcomes in an event come from the sample space, an event can never have more outcomes than the sample space, and it cannot have fewer than zero. A probability below 0 would be like a negative percent chance of something happening, and a probability above 1 would be like a more than 100% chance! So for any event ,   If , the event is impossible!  If , the event is guaranteed to happen!     You Try: Tossing a Coin Twice   A fair coin, with a head and a tail, is tossed two times in a row. Record the sample space, and then calculate the probability of  two heads.  the same outcome on each toss.  a head on the second toss.      Writing H for heads and T for tails, the sample space is    Only has two heads: .     and have the same outcome on each toss: .     and have a head on the second toss: .         Empirical Probability and Contingency Tables  Every probability we have calculated so far is a theoretical probability.    Theoretical probabilities deal with experiments that have defined (known) outcomes and probabilities.     Empirical probabilities calculate probabilities based on actual data or outcomes from studies, surveys, polls, and so on.     Data for empirical probabilities is often organized in a contingency table , which counts outcomes according to two categories at once. sorts a group of students by major and by class year.   Students by major and class year    Major Freshmen Sophomores Juniors Seniors Total  Arts 138 121 148 132 539  Humanities 258 301 275 283 1117  Social Science 142 151 130 132 555  Science\/Math 175 197 203 188 763  Total 713 770 756 735 2974     A Junior Science\/Math Major   Using , calculate the probability that a randomly selected student is a junior and a Science\/Math major.    We need two pieces.  The number of outcomes in the sample space is the total number of students, 2974.  The number of outcomes in the event space is the number of junior Science\/Math majors, 203.     Approximately 7% of the students are juniors and Science\/Math majors.     You Try: Reading a Contingency Table   Using , calculate the probability that a randomly selected student is  a freshman.  a freshman and a Humanities major.          .     .       Here is a second contingency table, with real-world data. shows the educational attainment, in millions, of the U.S. population aged 25 and over.   Educational attainment of the U.S. population aged 25 and over (in millions)    Group Less than 4 years of high school 4 years of high school only Some college 4 years or more of college Total  Male 14 25 20 23 82  Female 15 31 24 22 92  Total 29 56 44 45 174     Less Than Four Years of High School   Using , find the probability that a randomly selected person aged 25 and over had less than 4 years of high school.    The only restriction is that we want everyone with less than 4 years of high school, out of the total population given. The total is 174 (million) and 29 (million) had less than 4 years of high school, so      You Try: Educational Attainment   Using , find the probability that a randomly selected person aged 25 and over  had 4 years of high school only.  did not have 4 years of high school only.  was a female with 4 years or more of college.  was a male with some college or 4 years or more of college.         Applying the same method as the previous example,     To find the probability a person did not have 4 years of high school only, we add up every other category:     We restrict ourselves to the Female row and the 4 years or more of college column:     We restrict ourselves to the Male row, but now include two columns:         "
},
{
  "id": "def-experiment",
  "level": "2",
  "url": "sec-intro-probability.html#def-experiment",
  "type": "Definition",
  "number": "2.1",
  "title": "Experiment.",
  "body": " Experiment   An experiment is any activity that has an observable outcome.   "
},
{
  "id": "def-sample-space",
  "level": "2",
  "url": "sec-intro-probability.html#def-sample-space",
  "type": "Definition",
  "number": "2.2",
  "title": "Sample Space.",
  "body": " Sample Space   The set of all possible outcomes of an experiment is the sample space .   "
},
{
  "id": "def-event",
  "level": "2",
  "url": "sec-intro-probability.html#def-event",
  "type": "Definition",
  "number": "2.3",
  "title": "Event.",
  "body": " Event   An event is one or more outcomes of an experiment.  Note: an event always comes from the sample space.   "
},
{
  "id": "def-theoretical-probability",
  "level": "2",
  "url": "sec-intro-probability.html#def-theoretical-probability",
  "type": "Definition",
  "number": "2.4",
  "title": "Theoretical Probability.",
  "body": " Theoretical Probability   The theoretical probability of an event is    "
},
{
  "id": "ex-roll-four",
  "level": "2",
  "url": "sec-intro-probability.html#ex-roll-four",
  "type": "Example",
  "number": "2.5",
  "title": "Rolling a Four.",
  "body": " Rolling a Four   A fair six-sided die is rolled once. What is the probability of rolling a four?    To calculate we need the sample space and the event: There are 6 outcomes in the sample space and 1 way to roll a four, so    "
},
{
  "id": "yt-roll-die",
  "level": "2",
  "url": "sec-intro-probability.html#yt-roll-die",
  "type": "Checkpoint",
  "number": "2.6",
  "title": "You Try: Rolling a Single Die.",
  "body": " You Try: Rolling a Single Die   Roll a single fair six-sided die. List out each event space, then calculate the probability of rolling  an even number.  a number less than 5.      For each part, the sample space is still .    , so .     , so .      "
},
{
  "id": "yt-two-coin-tosses",
  "level": "2",
  "url": "sec-intro-probability.html#yt-two-coin-tosses",
  "type": "Checkpoint",
  "number": "2.7",
  "title": "You Try: Tossing a Coin Twice.",
  "body": " You Try: Tossing a Coin Twice   A fair coin, with a head and a tail, is tossed two times in a row. Record the sample space, and then calculate the probability of  two heads.  the same outcome on each toss.  a head on the second toss.      Writing H for heads and T for tails, the sample space is    Only has two heads: .     and have the same outcome on each toss: .     and have a head on the second toss: .      "
},
{
  "id": "subsec-empirical-probability-2",
  "level": "2",
  "url": "sec-intro-probability.html#subsec-empirical-probability-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Theoretical probabilities Empirical probabilities "
},
{
  "id": "subsec-empirical-probability-3",
  "level": "2",
  "url": "sec-intro-probability.html#subsec-empirical-probability-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "contingency table "
},
{
  "id": "tab-majors-class-year",
  "level": "2",
  "url": "sec-intro-probability.html#tab-majors-class-year",
  "type": "Table",
  "number": "2.8",
  "title": "Students by major and class year",
  "body": " Students by major and class year    Major Freshmen Sophomores Juniors Seniors Total  Arts 138 121 148 132 539  Humanities 258 301 275 283 1117  Social Science 142 151 130 132 555  Science\/Math 175 197 203 188 763  Total 713 770 756 735 2974   "
},
{
  "id": "ex-junior-sci-math",
  "level": "2",
  "url": "sec-intro-probability.html#ex-junior-sci-math",
  "type": "Example",
  "number": "2.9",
  "title": "A Junior Science\/Math Major.",
  "body": " A Junior Science\/Math Major   Using , calculate the probability that a randomly selected student is a junior and a Science\/Math major.    We need two pieces.  The number of outcomes in the sample space is the total number of students, 2974.  The number of outcomes in the event space is the number of junior Science\/Math majors, 203.     Approximately 7% of the students are juniors and Science\/Math majors.   "
},
{
  "id": "yt-majors-class-year",
  "level": "2",
  "url": "sec-intro-probability.html#yt-majors-class-year",
  "type": "Checkpoint",
  "number": "2.10",
  "title": "You Try: Reading a Contingency Table.",
  "body": " You Try: Reading a Contingency Table   Using , calculate the probability that a randomly selected student is  a freshman.  a freshman and a Humanities major.          .     .      "
},
{
  "id": "tab-education",
  "level": "2",
  "url": "sec-intro-probability.html#tab-education",
  "type": "Table",
  "number": "2.11",
  "title": "Educational attainment of the U.S. population aged 25 and over (in millions)",
  "body": " Educational attainment of the U.S. population aged 25 and over (in millions)    Group Less than 4 years of high school 4 years of high school only Some college 4 years or more of college Total  Male 14 25 20 23 82  Female 15 31 24 22 92  Total 29 56 44 45 174   "
},
{
  "id": "ex-education-less-than-hs",
  "level": "2",
  "url": "sec-intro-probability.html#ex-education-less-than-hs",
  "type": "Example",
  "number": "2.12",
  "title": "Less Than Four Years of High School.",
  "body": " Less Than Four Years of High School   Using , find the probability that a randomly selected person aged 25 and over had less than 4 years of high school.    The only restriction is that we want everyone with less than 4 years of high school, out of the total population given. The total is 174 (million) and 29 (million) had less than 4 years of high school, so    "
},
{
  "id": "yt-education",
  "level": "2",
  "url": "sec-intro-probability.html#yt-education",
  "type": "Checkpoint",
  "number": "2.13",
  "title": "You Try: Educational Attainment.",
  "body": " You Try: Educational Attainment   Using , find the probability that a randomly selected person aged 25 and over  had 4 years of high school only.  did not have 4 years of high school only.  was a female with 4 years or more of college.  was a male with some college or 4 years or more of college.         Applying the same method as the previous example,     To find the probability a person did not have 4 years of high school only, we add up every other category:     We restrict ourselves to the Female row and the 4 years or more of college column:     We restrict ourselves to the Male row, but now include two columns:       "
},
{
  "id": "sec-complements",
  "level": "1",
  "url": "sec-complements.html",
  "type": "Section",
  "number": "3",
  "title": "Complements",
  "body": " Complements  A recent survey polled individuals on how many credit cards they have. The results are summarized in .   Survey results: number of credit cards by age group    Age group Zero One Two or more Total  Ages 18 to 30 9 5 19 33  Ages over 30 18 10 20 48  Total 27 15 39 81     Credit Card Survey   Suppose an individual from the group in is randomly selected. Calculate the following probabilities and use proper notation.  Event : The person selected is over 30 years old.  Event : The person selected is not over 30 years old.  Event : The person selected has one or two or more credit cards.  Event : The person selected is aged 18 to 30 and has two or more credit cards.      There are 81 people in the sample space.  .  .  .  .      Notice that events and are opposites of each other: every person in the survey is either over 30 or not over 30. Also notice that their probabilities add to 1: The same thing happened in parts (a) and (b) of , where .   Complement   The complement of an event is all outcomes from the sample space that are not in . It is denoted or , and     Subtracting from both sides gives the form we use most often:   Probability is often associated with card games. Texas Hold'em Poker is a famous card game in which top players are constantly calculating approximate probabilities to help make decisions during the game.  A standard deck of 52 cards has four suits: clubs and spades, which are black, and hearts and diamonds, which are red. Each suit has 13 cards: an ace, the nine numbered cards 2 through 10, and three face cards , the jack, queen, and king. So a standard deck contains 4 cards of each rank, 13 cards of each suit, 26 red cards, 26 black cards, and 12 face cards. shows the whole deck and summarizes it. If you are unfamiliar with playing cards, take a moment to familiarize yourself with the deck; we will use it in many examples.   A standard deck of 52 playing cards   A standard deck of 52 playing cards arranged in four rows by suit, with the 12 face cards shaded.   The 52 cards are arranged in four rows, one row per suit. From top to bottom the rows are clubs (black), spades (black), hearts (red), and diamonds (red). Each row shows the 13 ranks of that suit from left to right: ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, jack, queen, and king. The jack, queen, and king in every row are shaded and labeled as face cards, giving 12 face cards in all. A note below the cards states that the ace is not a face card.      Composition of a standard deck of 52 cards    Suit Color Cards in suit Face cards (jack, queen, king)  Clubs Black 13 3  Spades Black 13 3  Hearts Red 13 3  Diamonds Red 13 3  Total 26 red, 26 black 52 12     Drawing a Queen   Consider a standard deck of 52 cards. Calculate the probability of drawing a queen, as well as the probability of not drawing a queen.    Since there are four queens in every deck, Since , we simply need Notice also that since there are four queens, there are 48 cards that are not queens, and .     You Try: Cards That Are Not   Consider a standard deck of 52 cards. Calculate the probability you are dealt  a card that is not a diamond.  a card that is not a face card.         Each suit has 13 cards, so , and     There are 12 face cards, so        "
},
{
  "id": "tab-credit-cards",
  "level": "2",
  "url": "sec-complements.html#tab-credit-cards",
  "type": "Table",
  "number": "3.1",
  "title": "Survey results: number of credit cards by age group",
  "body": " Survey results: number of credit cards by age group    Age group Zero One Two or more Total  Ages 18 to 30 9 5 19 33  Ages over 30 18 10 20 48  Total 27 15 39 81   "
},
{
  "id": "ex-credit-card-events",
  "level": "2",
  "url": "sec-complements.html#ex-credit-card-events",
  "type": "Example",
  "number": "3.2",
  "title": "Credit Card Survey.",
  "body": " Credit Card Survey   Suppose an individual from the group in is randomly selected. Calculate the following probabilities and use proper notation.  Event : The person selected is over 30 years old.  Event : The person selected is not over 30 years old.  Event : The person selected has one or two or more credit cards.  Event : The person selected is aged 18 to 30 and has two or more credit cards.      There are 81 people in the sample space.  .  .  .  .     "
},
{
  "id": "def-complement",
  "level": "2",
  "url": "sec-complements.html#def-complement",
  "type": "Definition",
  "number": "3.3",
  "title": "Complement.",
  "body": " Complement   The complement of an event is all outcomes from the sample space that are not in . It is denoted or , and    "
},
{
  "id": "sec-complements-9",
  "level": "2",
  "url": "sec-complements.html#sec-complements-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "face cards "
},
{
  "id": "fig-standard-deck",
  "level": "2",
  "url": "sec-complements.html#fig-standard-deck",
  "type": "Figure",
  "number": "3.4",
  "title": "",
  "body": " A standard deck of 52 playing cards   A standard deck of 52 playing cards arranged in four rows by suit, with the 12 face cards shaded.   The 52 cards are arranged in four rows, one row per suit. From top to bottom the rows are clubs (black), spades (black), hearts (red), and diamonds (red). Each row shows the 13 ranks of that suit from left to right: ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, jack, queen, and king. The jack, queen, and king in every row are shaded and labeled as face cards, giving 12 face cards in all. A note below the cards states that the ace is not a face card.    "
},
{
  "id": "tab-deck-composition",
  "level": "2",
  "url": "sec-complements.html#tab-deck-composition",
  "type": "Table",
  "number": "3.5",
  "title": "Composition of a standard deck of 52 cards",
  "body": " Composition of a standard deck of 52 cards    Suit Color Cards in suit Face cards (jack, queen, king)  Clubs Black 13 3  Spades Black 13 3  Hearts Red 13 3  Diamonds Red 13 3  Total 26 red, 26 black 52 12   "
},
{
  "id": "ex-queen",
  "level": "2",
  "url": "sec-complements.html#ex-queen",
  "type": "Example",
  "number": "3.6",
  "title": "Drawing a Queen.",
  "body": " Drawing a Queen   Consider a standard deck of 52 cards. Calculate the probability of drawing a queen, as well as the probability of not drawing a queen.    Since there are four queens in every deck, Since , we simply need Notice also that since there are four queens, there are 48 cards that are not queens, and .   "
},
{
  "id": "yt-complement-cards",
  "level": "2",
  "url": "sec-complements.html#yt-complement-cards",
  "type": "Checkpoint",
  "number": "3.7",
  "title": "You Try: Cards That Are Not.",
  "body": " You Try: Cards That Are Not   Consider a standard deck of 52 cards. Calculate the probability you are dealt  a card that is not a diamond.  a card that is not a face card.         Each suit has 13 cards, so , and     There are 12 face cards, so       "
},
{
  "id": "sec-or-probability",
  "level": "1",
  "url": "sec-or-probability.html",
  "type": "Section",
  "number": "4",
  "title": "“OR” Probability",
  "body": " OR Probability   A 3 or a King   Consider a standard deck of 52 cards. Calculate the probability you are dealt a card that is either a 3 or a king.    There are four 3s and four kings, and no card is both a 3 and a king. So we can simply add the two probabilities:      Question: What is the probability of drawing a 3 or a red card? Can we simply add the two probabilities again? The answer depends on whether the two events can happen at the same time.   Mutually Exclusive   Given two events and , if it is impossible for them to occur at the same time, we say that and are mutually exclusive .    Drawing a 3 and drawing a king are mutually exclusive, which is why we could add in .   You Try: A 3 or a Red Card   Calculate the probability of drawing a 3 or a red card from a standard deck of 52 cards.    Count the outcomes in each event.  Number of outcomes for a 3: 4.  Number of outcomes for a red card: 26.  But there are also 2 red 3s (the 3 of hearts and the 3 of diamonds), which are included in both counts.    These events are not mutually exclusive, so we must subtract the 2 outcomes that were counted twice: Therefore      You Try: Mutually Exclusive Die Rolls?   A fair six-sided die is rolled once.  Are the events of rolling a number greater than 4 and rolling an odd number mutually exclusive?  Calculate the probability of rolling a number greater than 4 or an odd number.         Look closely at the event spaces: a number greater than 4 is and an odd number is . The outcome of rolling a 5 is in both events, so they are not mutually exclusive.    We have and , but there are not distinct outcomes, since rolling a 5 is in both events. We subtract the outcome that was counted twice:         The Word and  In the last solution we used the probability of rolling a number greater than 4 and an odd number. Here the word and describes outcomes that belong to both events at the same time. In you will learn how to connect multiple events using the word and.     OR Probability   Given two events and , the probability of  or  , denoted , is as follows.   If and are mutually exclusive, then     If and are not mutually exclusive, then where accounts for the ways the two events can occur at the same time.        You Try: Credit Card Survey   Use the credit card survey in .  Calculate the probability that a randomly selected person is aged 18 to 30 or has zero credit cards.  Calculate the probability that a randomly selected person has zero or one credit card.         These events are not mutually exclusive: 9 people are aged 18 to 30 and have zero credit cards.     These events are mutually exclusive, since no one has both zero and one credit card.        "
},
{
  "id": "ex-three-or-king",
  "level": "2",
  "url": "sec-or-probability.html#ex-three-or-king",
  "type": "Example",
  "number": "4.1",
  "title": "A 3 or a King.",
  "body": " A 3 or a King   Consider a standard deck of 52 cards. Calculate the probability you are dealt a card that is either a 3 or a king.    There are four 3s and four kings, and no card is both a 3 and a king. So we can simply add the two probabilities:    "
},
{
  "id": "def-mutually-exclusive",
  "level": "2",
  "url": "sec-or-probability.html#def-mutually-exclusive",
  "type": "Definition",
  "number": "4.2",
  "title": "Mutually Exclusive.",
  "body": " Mutually Exclusive   Given two events and , if it is impossible for them to occur at the same time, we say that and are mutually exclusive .   "
},
{
  "id": "yt-three-or-red",
  "level": "2",
  "url": "sec-or-probability.html#yt-three-or-red",
  "type": "Checkpoint",
  "number": "4.3",
  "title": "You Try: A 3 or a Red Card.",
  "body": " You Try: A 3 or a Red Card   Calculate the probability of drawing a 3 or a red card from a standard deck of 52 cards.    Count the outcomes in each event.  Number of outcomes for a 3: 4.  Number of outcomes for a red card: 26.  But there are also 2 red 3s (the 3 of hearts and the 3 of diamonds), which are included in both counts.    These events are not mutually exclusive, so we must subtract the 2 outcomes that were counted twice: Therefore    "
},
{
  "id": "yt-die-mutually-exclusive",
  "level": "2",
  "url": "sec-or-probability.html#yt-die-mutually-exclusive",
  "type": "Checkpoint",
  "number": "4.4",
  "title": "You Try: Mutually Exclusive Die Rolls?",
  "body": " You Try: Mutually Exclusive Die Rolls?   A fair six-sided die is rolled once.  Are the events of rolling a number greater than 4 and rolling an odd number mutually exclusive?  Calculate the probability of rolling a number greater than 4 or an odd number.         Look closely at the event spaces: a number greater than 4 is and an odd number is . The outcome of rolling a 5 is in both events, so they are not mutually exclusive.    We have and , but there are not distinct outcomes, since rolling a 5 is in both events. We subtract the outcome that was counted twice:       "
},
{
  "id": "rem-and-outcomes",
  "level": "2",
  "url": "sec-or-probability.html#rem-and-outcomes",
  "type": "Remark",
  "number": "4.5",
  "title": "The Word “and”.",
  "body": " The Word and  In the last solution we used the probability of rolling a number greater than 4 and an odd number. Here the word and describes outcomes that belong to both events at the same time. In you will learn how to connect multiple events using the word and.   "
},
{
  "id": "def-or-probability",
  "level": "2",
  "url": "sec-or-probability.html#def-or-probability",
  "type": "Definition",
  "number": "4.6",
  "title": "OR Probability.",
  "body": " OR Probability   Given two events and , the probability of  or  , denoted , is as follows.   If and are mutually exclusive, then     If and are not mutually exclusive, then where accounts for the ways the two events can occur at the same time.      "
},
{
  "id": "yt-credit-card-or",
  "level": "2",
  "url": "sec-or-probability.html#yt-credit-card-or",
  "type": "Checkpoint",
  "number": "4.7",
  "title": "You Try: Credit Card Survey.",
  "body": " You Try: Credit Card Survey   Use the credit card survey in .  Calculate the probability that a randomly selected person is aged 18 to 30 or has zero credit cards.  Calculate the probability that a randomly selected person has zero or one credit card.         These events are not mutually exclusive: 9 people are aged 18 to 30 and have zero credit cards.     These events are mutually exclusive, since no one has both zero and one credit card.       "
},
{
  "id": "sec-conditional-probability",
  "level": "1",
  "url": "sec-conditional-probability.html",
  "type": "Section",
  "number": "5",
  "title": "Conditional Probability",
  "body": " Conditional Probability  Many of the experiments we have looked at so far have involved only a single event. We now expand our knowledge of probability to multiple events.   Drawing Two Aces   Two cards are drawn from a standard deck of 52 cards. What is the probability of drawing two aces?    Does make sense? No! That would only be correct if we replaced the first card before drawing the second.  Once the first card is drawn, there are only 51 cards left to pick from, and if the first card was an ace, there are only 3 aces left. We need where is and is the probability of an ace given that an ace has already been drawn.    Once the first ace is chosen, the probability that the second card chosen is an ace is called a conditional probability. We describe it as the probability of an ace given an ace has been drawn.    Conditional Probability   A conditional probability is the probability of an event occurring, given that another event has already occurred. The probability of occurring given has already occurred is denoted read the probability of given .      You Try: A Jack and Then a Face Card   Two cards are drawn from a standard deck of 52 cards. Calculate the probability that you draw a jack and then a face card.    After a jack is drawn, 51 cards remain. The jack was itself a face card, so only 11 face cards remain.      You Try: Rolling Two Ones   Given a fair six-sided die, determine the probability of rolling two ones in a row.    If we roll the die once, . Does the number of outcomes in the sample space or event space change for the second roll, like it did in the card example? No! The second roll again has , so     These two problems show two different situations that we want to be aware of. Rolling two ones is an example of independent events, while the card examples are examples of dependent events.   Independent Events   Two events are independent events if the probability of one event occurring does not affect the probability of the other event occurring.     Dependent Events   Two events are dependent events if the occurrence of one event changes the probability of the other event occurring.     You Try: Independent or Dependent?   Determine whether the following events are independent or dependent, and then calculate their probability.   A coin is flipped three times. Determine the probability of flipping a tails, given the first two flips were heads.    A bag contains six blue disks, four red disks, and eight green disks. What is the probability that you draw a green disk and then, without replacing it, a red disk?           Independent. The first two flips do not affect the third: The conditional probability is equal to the ordinary probability!     Dependent. There are disks, so . After a green disk is removed, 17 disks remain, 4 of them red, so Applying the FCP,        "
},
{
  "id": "ex-two-aces",
  "level": "2",
  "url": "sec-conditional-probability.html#ex-two-aces",
  "type": "Example",
  "number": "5.1",
  "title": "Drawing Two Aces.",
  "body": " Drawing Two Aces   Two cards are drawn from a standard deck of 52 cards. What is the probability of drawing two aces?    Does make sense? No! That would only be correct if we replaced the first card before drawing the second.  Once the first card is drawn, there are only 51 cards left to pick from, and if the first card was an ace, there are only 3 aces left. We need where is and is the probability of an ace given that an ace has already been drawn.   "
},
{
  "id": "def-conditional-probability",
  "level": "2",
  "url": "sec-conditional-probability.html#def-conditional-probability",
  "type": "Definition",
  "number": "5.2",
  "title": "Conditional Probability.",
  "body": " Conditional Probability   A conditional probability is the probability of an event occurring, given that another event has already occurred. The probability of occurring given has already occurred is denoted read the probability of given .    "
},
{
  "id": "yt-jack-then-face",
  "level": "2",
  "url": "sec-conditional-probability.html#yt-jack-then-face",
  "type": "Checkpoint",
  "number": "5.3",
  "title": "You Try: A Jack and Then a Face Card.",
  "body": " You Try: A Jack and Then a Face Card   Two cards are drawn from a standard deck of 52 cards. Calculate the probability that you draw a jack and then a face card.    After a jack is drawn, 51 cards remain. The jack was itself a face card, so only 11 face cards remain.    "
},
{
  "id": "yt-two-ones",
  "level": "2",
  "url": "sec-conditional-probability.html#yt-two-ones",
  "type": "Checkpoint",
  "number": "5.4",
  "title": "You Try: Rolling Two Ones.",
  "body": " You Try: Rolling Two Ones   Given a fair six-sided die, determine the probability of rolling two ones in a row.    If we roll the die once, . Does the number of outcomes in the sample space or event space change for the second roll, like it did in the card example? No! The second roll again has , so    "
},
{
  "id": "def-independent-events",
  "level": "2",
  "url": "sec-conditional-probability.html#def-independent-events",
  "type": "Definition",
  "number": "5.5",
  "title": "Independent Events.",
  "body": " Independent Events   Two events are independent events if the probability of one event occurring does not affect the probability of the other event occurring.   "
},
{
  "id": "def-dependent-events",
  "level": "2",
  "url": "sec-conditional-probability.html#def-dependent-events",
  "type": "Definition",
  "number": "5.6",
  "title": "Dependent Events.",
  "body": " Dependent Events   Two events are dependent events if the occurrence of one event changes the probability of the other event occurring.   "
},
{
  "id": "yt-independent-or-dependent",
  "level": "2",
  "url": "sec-conditional-probability.html#yt-independent-or-dependent",
  "type": "Checkpoint",
  "number": "5.7",
  "title": "You Try: Independent or Dependent?",
  "body": " You Try: Independent or Dependent?   Determine whether the following events are independent or dependent, and then calculate their probability.   A coin is flipped three times. Determine the probability of flipping a tails, given the first two flips were heads.    A bag contains six blue disks, four red disks, and eight green disks. What is the probability that you draw a green disk and then, without replacing it, a red disk?           Independent. The first two flips do not affect the third: The conditional probability is equal to the ordinary probability!     Dependent. There are disks, so . After a green disk is removed, 17 disks remain, 4 of them red, so Applying the FCP,       "
},
{
  "id": "sec-and-probability",
  "level": "1",
  "url": "sec-and-probability.html",
  "type": "Section",
  "number": "6",
  "title": "“AND” Probability",
  "body": " AND Probability  We can rephrase using slightly different terminology:   Two cards are drawn from a well-shuffled deck of 52 cards. What is the probability of drawing an ace and another ace?    Two cards are drawn from a well-shuffled deck of 52 cards, where the first card is replaced and the deck is shuffled again before the second draw. What is the probability of drawing an ace and another ace?     In the first scenario the events are dependent, and in the second they are independent. This leads to a formula for connecting multiple events with the word and.    AND Probability   Given two events and , the probability of occurring and then , denoted , is as follows.   If and are independent, then     If and are dependent, then      Note: when and are dependent, .    Applied to the two scenarios above, drawing without replacement gives , while drawing with replacement gives .   You Try: Forming a Student Government Committee   Three students are going to be selected to form a student government committee, one at a time, from five freshmen, two sophomores, and four juniors.  Calculate the probability that the first two students are freshmen and the last is a junior.  Calculate the probability that the first is a sophomore, the second is a freshman, and the third is a junior.      There are students. Each selection removes one student, so the events are dependent.   After one freshman is chosen, 10 students remain, 4 of them freshmen. After a second freshman is chosen, 9 students remain, 4 of them juniors.              You Try: Blood Types   A blood bank catalogs the types of blood, including positive or negative Rh-factor, given by donors in the last five days. The number of donors who gave each blood type is given in the following table.    Rh-factor Type O Type A Type B Type AB Total  Positive 156 139 37 12 344  Negative 28 25 8 4 65  Total 184 164 45 16 409   Suppose a donor is randomly selected. Calculate the probability the donor has  O positive blood.  AB blood, given the donor's blood is Rh-negative.  AB blood, given the donor's blood is Rh-positive.         There are 156 O positive donors out of 409 donors:     Since we are given the blood is negative, the sample space shrinks to the Negative row: 65 donors, 4 of them type AB.     Now the sample space is the Positive row: 344 donors, 12 of them type AB.        "
},
{
  "id": "def-and-probability",
  "level": "2",
  "url": "sec-and-probability.html#def-and-probability",
  "type": "Definition",
  "number": "6.1",
  "title": "AND Probability.",
  "body": " AND Probability   Given two events and , the probability of occurring and then , denoted , is as follows.   If and are independent, then     If and are dependent, then      Note: when and are dependent, .   "
},
{
  "id": "yt-student-committee",
  "level": "2",
  "url": "sec-and-probability.html#yt-student-committee",
  "type": "Checkpoint",
  "number": "6.2",
  "title": "You Try: Forming a Student Government Committee.",
  "body": " You Try: Forming a Student Government Committee   Three students are going to be selected to form a student government committee, one at a time, from five freshmen, two sophomores, and four juniors.  Calculate the probability that the first two students are freshmen and the last is a junior.  Calculate the probability that the first is a sophomore, the second is a freshman, and the third is a junior.      There are students. Each selection removes one student, so the events are dependent.   After one freshman is chosen, 10 students remain, 4 of them freshmen. After a second freshman is chosen, 9 students remain, 4 of them juniors.            "
},
{
  "id": "yt-blood-bank",
  "level": "2",
  "url": "sec-and-probability.html#yt-blood-bank",
  "type": "Checkpoint",
  "number": "6.3",
  "title": "You Try: Blood Types.",
  "body": " You Try: Blood Types   A blood bank catalogs the types of blood, including positive or negative Rh-factor, given by donors in the last five days. The number of donors who gave each blood type is given in the following table.    Rh-factor Type O Type A Type B Type AB Total  Positive 156 139 37 12 344  Negative 28 25 8 4 65  Total 184 164 45 16 409   Suppose a donor is randomly selected. Calculate the probability the donor has  O positive blood.  AB blood, given the donor's blood is Rh-negative.  AB blood, given the donor's blood is Rh-positive.         There are 156 O positive donors out of 409 donors:     Since we are given the blood is negative, the sample space shrinks to the Negative row: 65 donors, 4 of them type AB.     Now the sample space is the Positive row: 344 donors, 12 of them type AB.       "
},
{
  "id": "sec-probability-perms-combos",
  "level": "1",
  "url": "sec-probability-perms-combos.html",
  "type": "Section",
  "number": "7",
  "title": "Probability with Permutations and Combinations",
  "body": " Probability with Permutations and Combinations   Recall:    Permutations (order matters): . The Fundamental Counting Principle is a special case of a permutation.    Combinations (order does not matter): .      Goal: to use these formulas to calculate the number of outcomes in the sample space and in the event space.   A PIN With No Repeated Digits   A 4-digit PIN is selected at random. What is the probability that the PIN has no repeated digits?     Sample space: each of the four digits has 10 options, so there are    Event space: with no repeated digits, each digit has one fewer option than the digit before it:         You Try: Choosing Club Officers   You and three friends are part of a school club consisting of ten members. If the officers (president and vice president) are chosen at random, what is the probability that you are chosen for president and one of your friends is chosen for vice president?     Sample space: the order of the officers matters, so there are to choose a president and vice president.   Event space: there is only 1 way to choose you as president and 3 ways to choose a friend as vice president, so there are ways.   We could also apply the FCP directly to the probabilities: .     You Try: Exactly One Ace   You are dealt five cards from a standard deck of 52 cards. What is the probability you have exactly one ace?     Sample space: the order of the cards in a hand does not matter, so there are    Event space: to get our one ace, we need ways. To get the other four cards, we have 48 non-ace cards, so ways. In total, by the FCP, we have         You Try: Two Spades and Three Hearts   You are dealt five cards from a standard deck of 52 cards. What is the probability of a hand with 2 spades and 3 hearts?     Sample space: the same as before, 2,598,960 five-card hands.   Event space: there are ways to choose the spades and ways to choose the hearts. By the FCP, there are hands.     "
},
{
  "id": "ex-pin",
  "level": "2",
  "url": "sec-probability-perms-combos.html#ex-pin",
  "type": "Example",
  "number": "7.1",
  "title": "A PIN With No Repeated Digits.",
  "body": " A PIN With No Repeated Digits   A 4-digit PIN is selected at random. What is the probability that the PIN has no repeated digits?     Sample space: each of the four digits has 10 options, so there are    Event space: with no repeated digits, each digit has one fewer option than the digit before it:       "
},
{
  "id": "yt-club-officers",
  "level": "2",
  "url": "sec-probability-perms-combos.html#yt-club-officers",
  "type": "Checkpoint",
  "number": "7.2",
  "title": "You Try: Choosing Club Officers.",
  "body": " You Try: Choosing Club Officers   You and three friends are part of a school club consisting of ten members. If the officers (president and vice president) are chosen at random, what is the probability that you are chosen for president and one of your friends is chosen for vice president?     Sample space: the order of the officers matters, so there are to choose a president and vice president.   Event space: there is only 1 way to choose you as president and 3 ways to choose a friend as vice president, so there are ways.   We could also apply the FCP directly to the probabilities: .   "
},
{
  "id": "yt-one-ace",
  "level": "2",
  "url": "sec-probability-perms-combos.html#yt-one-ace",
  "type": "Checkpoint",
  "number": "7.3",
  "title": "You Try: Exactly One Ace.",
  "body": " You Try: Exactly One Ace   You are dealt five cards from a standard deck of 52 cards. What is the probability you have exactly one ace?     Sample space: the order of the cards in a hand does not matter, so there are    Event space: to get our one ace, we need ways. To get the other four cards, we have 48 non-ace cards, so ways. In total, by the FCP, we have       "
},
{
  "id": "yt-spades-hearts",
  "level": "2",
  "url": "sec-probability-perms-combos.html#yt-spades-hearts",
  "type": "Checkpoint",
  "number": "7.4",
  "title": "You Try: Two Spades and Three Hearts.",
  "body": " You Try: Two Spades and Three Hearts   You are dealt five cards from a standard deck of 52 cards. What is the probability of a hand with 2 spades and 3 hearts?     Sample space: the same as before, 2,598,960 five-card hands.   Event space: there are ways to choose the spades and ways to choose the hearts. By the FCP, there are hands.    "
},
{
  "id": "sec-expected-value",
  "level": "1",
  "url": "sec-expected-value.html",
  "type": "Section",
  "number": "8",
  "title": "Expected Value",
  "body": " Expected Value  Expected value gives us a numerical computation for the value of a game or situation.   Guessing on the Old SAT   The old SAT consisted of multiple-choice questions, each with five responses and one correct response. If you responded correctly, you earned one point. If you responded incorrectly, you lost point. If you did not respond, you earned 0 points. Is there anything to gain from guessing?    To calculate, we multiply the value of each outcome by the probability of that outcome, and then add all of the products together. There are two outcome categories for a random guess on a single question.    Outcome Value Probability Value probability  1) Answering correctly  2) Answering incorrectly   The expected value of a single question is You expect to earn 0 points per question if you randomly guess, so there is nothing to gain (or lose) from guessing.     Expected Value   To calculate the expected value of a game or situation, multiply the value of each outcome by the probability of that outcome, and then add all of the products together. If the outcomes have values with probabilities , then      A Coin-Flipping Game   You play a game that involves flipping a coin 3 times in a row, and it costs $5 to play. If you flip 3 heads you win $20, if you flip 2 heads you win $10, otherwise you win nothing. What is the expected value of the game?    The sample space is Each value below accounts for the $5 cost to play. For example, winning $20 is a net gain of dollars.    Outcome Value (dollars) Probability Value probability  1) Win with 3 heads  2) Win with 2 heads  3) Lose   The expected value of a single play is We expect, on average, to earn $1.25 each time we play. So, for example, if we play 10 times we would expect to earn about $12.50.    "
},
{
  "id": "ex-old-sat",
  "level": "2",
  "url": "sec-expected-value.html#ex-old-sat",
  "type": "Example",
  "number": "8.1",
  "title": "Guessing on the “Old” SAT.",
  "body": " Guessing on the Old SAT   The old SAT consisted of multiple-choice questions, each with five responses and one correct response. If you responded correctly, you earned one point. If you responded incorrectly, you lost point. If you did not respond, you earned 0 points. Is there anything to gain from guessing?    To calculate, we multiply the value of each outcome by the probability of that outcome, and then add all of the products together. There are two outcome categories for a random guess on a single question.    Outcome Value Probability Value probability  1) Answering correctly  2) Answering incorrectly   The expected value of a single question is You expect to earn 0 points per question if you randomly guess, so there is nothing to gain (or lose) from guessing.   "
},
{
  "id": "def-expected-value",
  "level": "2",
  "url": "sec-expected-value.html#def-expected-value",
  "type": "Definition",
  "number": "8.2",
  "title": "Expected Value.",
  "body": " Expected Value   To calculate the expected value of a game or situation, multiply the value of each outcome by the probability of that outcome, and then add all of the products together. If the outcomes have values with probabilities , then    "
},
{
  "id": "ex-coin-game",
  "level": "2",
  "url": "sec-expected-value.html#ex-coin-game",
  "type": "Example",
  "number": "8.3",
  "title": "A Coin-Flipping Game.",
  "body": " A Coin-Flipping Game   You play a game that involves flipping a coin 3 times in a row, and it costs $5 to play. If you flip 3 heads you win $20, if you flip 2 heads you win $10, otherwise you win nothing. What is the expected value of the game?    The sample space is Each value below accounts for the $5 cost to play. For example, winning $20 is a net gain of dollars.    Outcome Value (dollars) Probability Value probability  1) Win with 3 heads  2) Win with 2 heads  3) Lose   The expected value of a single play is We expect, on average, to earn $1.25 each time we play. So, for example, if we play 10 times we would expect to earn about $12.50.   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
