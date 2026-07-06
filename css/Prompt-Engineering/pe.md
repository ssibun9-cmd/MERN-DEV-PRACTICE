What is prompt engineering:-

- Prompt engineering is the practice of designing and refining the instruction (called prompts) given to an ai model to get better ,more accurate and more useful output.

What is LLM:-
- LLM stands for large language model.
- it is an AI model trained for maasive amount of text data to->

1. understand language
2. predict the next word in a sentence
3. generate meaningful response

ex.google keyboard
- prompt enginerring:- How you talk
- LLM:- who you are talking to

What's the role of LLM in prompt engineering:-

1. read our prompt 
2. Interpret our intent
3. generate a good response based on our prompt

Module 1:- Introduction to LLM and Prompting Basics

Descriminative AI->
- It's a AI technique that's helps us to callsify the data.
1. Email - spam or not
2. face ID(face recognition)
3. Netflix recomendation etc....

Generative AI->
- In generative AI it not classify the data  but it generate the new data through AI.
- ex
1. chatgpt(text and image generation)
2. Midjourny (Image generation)
3. Github Copilot (code generation) etc..

Elovation of -> RNN,LSTM & Transformer 

RNN:- Recurrent Neural Network
- An RNN is type of Neural network desing to process Sequential data like...
 - text
 - speach
 - time series etc...

- It process the data step by step.
- It remember privious information using hidden atate in RNN.

Previous information ->RNN ->New information

EX. Sentence ->"i love AI"
RNN reads it - "i"->then "love"-> then "AI"
(like keeping memory of previous word)

The disadvantages are
1. it can't remember a long sentence because of short memory.
2. Struggle with reading long sentences.

LSTM:- Long Short-Term Memory
- It is an improved version of RNN.

How LSTM Works->
- LSTM uses some gates to control information.
 - forget gate ->Remove the useless data
 - input gate ->Adds new data
 - output gate ->Decides whats the output

- Basically it's act's like a memory system.

Advantages-> 
- It sloves RNN's problem.
- Works well for
 - language translation
 - speech recognition
 - Time series prediction

Transformer->

- It is a modern AI technique or architecture that power LLM's (like chatgpt)

How it works:-
- It uses self-attention mechnism.
  (it allows to understand context, relation between words in a sequence)
- Looks at all words at once not step by step.

Ex."The animal didn't cross the road because it was tired"
- in this ex, the trasformer understand "It" refers to animal using attention mechanism.

Advantages:-
1. Handle long context very well.
2. Faster(processing is very farst)
3. Give more accurate o/p then RNN/LSTM.


FEATURE            RNN           LSTM          Transformer
Data Processing    sequential    sequential    parallel
Memory             short         long          very long
Speed              slow          slow          fast
Performance        basic         better        best

prompt Engineering->
- By the help of transformer we can do prompt engineering in a better way.

1. long context: transformer

2. 



- AI don't read our words , it read tokens 
- we can't take one token as a one word , although "unbelievable" word can segricate to different token.

ex.

- words : "playing"-> "play" + "ing"
        : "transformation"->"trans" + "for" + "ation"

- AI didn't understand word directlly so we can segricate different token to form prefix (re ,un ) and suffix (ing , ation, ed) so that Ai can recreate some words by recignize it properly.

Token->

AI tools                   approx token limit
ChatGpt                    ~128,000 to ~256,000 token
                           (denepding upon version)
Gemini                     ~1,000,000 to 2,000,000 tokens
Claude                     ~200,000 tokens(Standard)
                           upto ~1,000,000 tokens(enterprize)
perplexity                 ~128,000 to ~200,000 tokens   



Context Window of different LLMS:-

1. ChatGpt -> exelent for long discussion, essays, emails , summerization within it's ~128k - ~ 256k tokens

2. Gemini -> procrssing multiple books,large size docs at once,large codebase analysis in one snapshot, complex project tasks across long charts etc...

3. claude -> it ideal for large document resaoning/scanning with more safety.

4. perplexity -> uses in various backend model.


Structure prompting->

1. Role(person role)
2. context
3. task(What action we perform)
4. Constraints (Negetive Constraints)
5. Output

we can take some scenario for prompting ->

use case -1 : writting & content creation 
simple prompt -> write a cold email for google internship

engineering prompt-> "act as a carrier coach. write a personalised cold email to a recruiter at google for a data science internship.mention my proficiency in python &sql. Keep the tone profesional but eager and limit is 150 words "

use case 2 : Coding and technical task

simple prompt-> fix this code(some code)

engineering prompt-> "Act as a senior developer .review the following code for a log-in logics,identify potential security vulnarabilities and logical errors.provide the corrected code with comments explaining each fix."


Module 2:- Core prompting technique ->

1. Zero shot prompting : "Direct order"
    - In this prompting we  didn't give any example to AI but we provide a small instruction and we think that by the help of pre-trained knowledge,AI will provide the answers.

prompt-> Classify the sentiment of this review:" The battery lifr of this laptop is amazing but the screen is a bit dull"

2. Few sort prompting : "The pattern Maker"

- we have faced some problem on zero sort prompting because sometimes it failed but in few sort prompting we have to give some examples to understand the pattern of our prompt then it gives a good response.

ex. give the customer feedback in json format.
input/prompt : 

example 1-> I love the pizza! -> {"sentiment" : "positive","lable" : 1}
exmaple 2-> The delivery was late -> {"sentiment" : "negetive","lable":0}


3. chain of thought(COT) : the "logical thinker"

- this is the most imp. technique to slove complex problem. if we put anything in AI ,and we give prompt "think step by step" but AI will look in full sentence and create the logic then give the output. so it's create a little confution.

- use case -> 
- prompt -> "A farmer has 15 sheep. All but 8 die. How much are left ? lte's think step-by-step"

1. total sheep-15
2. all but 8 die means only 8 are left but rest sheep are die
3. so only 8 sheep are present


4. Instruction prompting : framework

-In this prompting we can put step by step instruction so that it give the required output.

- preson (role) :"act as a senior python developer"
- constraints(limit) : "Don't use external libraries. keep code under 20 lines"
- Specific instruction :"Explain the code like i am 5 year old"

use case-> writting professional email

prompt-> "act as a polite HR manager. write a rejection email for a candidate who cleared the interview but we can't hire due to buget cuts.Mention that will keep their cv for future. constraints -> keep it simple and empathetic don't mention the excat bugget ammount "

Module-3 :- Advanced prompt engineering Frameworks->
1. React framework (reason + action)

- react means reason + acting.
- before some time AI only think or only give the result but now in react framework AI will work on the basic of a loop. like it will think first then give the result then think again wheather it's right or wrong then again gives the result.

Use case:-> Researching a market trend using AI with browsing capabilities (like chatgpt with search or perplexity)

prompt -> "slove the following task using a thought-action-obvservation loop. Task: analyze the current stock preformance of NVIDIA compared to it's competitors in the last 7 days. Instruction: 1. start with a 'thought'(what do we need to find ?) 2. perform an action (search the specific data) 3. provide an observation (summarize what we find) 4. repeat until you can provide a final recomendation for a sort-term investor. "

2. Three of THoughts(TOT)

- "three of thoughts " is more efficient than "chain of thoughts",we can sau TOT is a big brother of COT.
- in COT AI can think for only one line but in TOT it can segricate one line into different branches/ nodes like as a tree then think it separately.

use case:->in TOT the strategies are suppose will take A,b, and C in these thrre branches of a line suppose we find B will work better than C / A then they cancel C / A only take B as the resultant.

Prompt :- "Imagine three different experts are brainstroming a solution to this problem : how can a small local bakery increases it's sales by 50% in 3 months with a bugget of only $500 ?"