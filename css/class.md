- we used selecters for selecting an html element for the shake of designing
- there are basically 5 types of selecters are there
1. Id selecter :- 
 - is a selecter is a type of selecter that use for unique design.
 - it is denoted by "#". 
2. Class selecter 
 - Class selecter is a type of selecter that used for similar design in multiple element. 
 - it denoted by ".".
3. Group selecter
  IT isn a type of selecter that used for design more than one elemenmt by creating a Group
4. Univershal Selector
  - it is a type of selector that used for design whole html element in a single design 
  - it is denoted by "*". 
5. Element Selector
   - it used to design single single element separatelly.


   Propoties in CSS :- 
   1. color 
   2. background color 
   3. text-align :left/right/center
   4. text_decoration: underline/overline/line-through
   5. font-weight: normal/bold/bolder/100/200 etc.....
   6. font-family : italic/san-sarif etc......
   7. line-height : 1/2/3/4 etc.....
   8. text-transform : uppercase/lowercase/capitalize

Box model in CSS
- box model is used for properly placed the element in the right direction .
- it majors all the size of that perticular element and place them.
- there are 5 types of box model are there...
1. height
2. width 
3. border(border-radius)
4. margin (left,right,top,buttom)
5. padding (left,right,top,buttom)

Display properties in CSS
- We used display porperty to diplsy our element in a proper form to display.
- Basically there are 4 types of porperty like...

1. display-inline -> takes only the space required by the element 
2. display-block -> takes full space availble in width
3. display-inline-block -> similar to display inline but difference is that when we apply padding over here
4. display nome -> to remove element from the document flow. (none-nothing)

Flex-box in CSS:-

- we can use CSS flex-box to create 1D design in a single page
- Flex-box has some properties like..
1. display:flex:
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content: center/space-between/space-evenly/space-around
4. align-item : center/top/buttom
5. flex-wrap : wrap/no-wrap

Grid-layout in CSS:-

- CSS grid-layout is a 2D layout ssystem for the web.
- A grid is a collection of horizontal and vertical lines creating a pattern against which we can line up our design element.
- some imp. properties of grid-layout...
1. display:grid;
2. grid-template-column:repeat(4,1fr)/100 200 300;
3. grid-gap:20px/30px/etc....
4. grid-auto-rows:100px /200px/ etc..... 

Css Units:-

- basically there are multiple units in css but we will discus some im. units.

1. px(pixel) - fixed
2. % (persentage) - fully depends upon their parent element
3. vh (viewport height) and vw (viewpost width) -> it will increase or decrease their size as per the screen size.
4. vmax (viewpost maximum) -> if the screen size can be squized to a phone screen so our content can be small so it break that and create a new line of content. 
5. em &rem (root units of CSS) -> we can handle all the tag by a root element/tag so that it would be feasible for our content.

html - semantic tags
css - animation (scale,skew,rotate,etc..) , position property,.

position property in CSS:-
- the PP specify the type of positioning method used for an element
- there are 5 types of position property are there..

1. static - deafult value , not change their position 
2. relative - the element is positioned relative to it's normal position.
3. absolute - the element is positioned relative to it's ancetors.
4. fixed - the element is positioned relative to the browser window.
5. sticky - the element is positioned based on there user scroll position.
 

 Animation in CSS ->
 - Animation(Transition) - to change the state of an object.
 - transition enables you to define the transition between two states of an element.
 - some important transition are...
 1. transition-property :- property you want to transition(font-size,color,background-color) 
 2. transition-duration :- 2s/3s/4s/etc....
 3. transition-timing-function :- ease-in/ ease-out/ ease-in-out/linear/ steps(4) etc...
 4. transition-delay :- 2s/3s etc.....
 - transition shorthand(property names/duration/timing-function/delay)
  transiton: font-size 2s ease-in 5s;


Aniamtion (transform) :-
- it's used to apply 2D and 3D transformation to an element.

1. Transform (Rotate) ->
 - transform: rotate(45 deg/90deg etc....)
 - rotate: 45 deg;
 - rotateX: 45deg;
 - rotateY: 45deg;
 - rotateZ: 45deg;

2. Transform (scale) ->
 - transform: scale(2/3 etc..)
 - transform: scale(1,2); 
 - transform: scaleX(1,2); 
 - transform: scaleY(1,2); 

3. Transform (Skew) ->
 - transform: skew(45deg);
 - transform: skewX(45deg);
 - transform: skewY(45deg);
 - transform: skewZ(45deg); 
