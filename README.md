1. parent()
   
$('#p1').parent()

Zwraca bezpośredniego rodzica wybranego elementu (#p1).

W przykładzie zmieniono kolor tła rodzica:
$('#p1').parent().css('background-color', '#cce5ff')

2. parents()
   
$('#p2').parents()

Zwraca wszystkich przodków elementu (#p2) aż do <html>.

W przykładzie ustawiono obramowanie przodków:

$('#p2').parents().css('border', '2px dotted red')

3. children()
$('#div1').children()


Zwraca bezpośrednie dzieci elementu (#div1).

Nie obejmuje wnuków ani dalszych zagnieżdżeń.

Przykład:

$('#div1').children().css('background-color', '#d4fcd4')

4. on() + click (delegacja zdarzeń)
$('ul').on('click', 'li', function(e){ ... })


Obsługuje zdarzenia kliknięcia, nawet dla elementów dodanych dynamicznie.

e.stopPropagation() zatrzymuje propagację zdarzenia do rodziców (ważne przy zagnieżdżonych listach).

5. siblings()
$(this).siblings()


Zwraca wszystkie elementy będące rodzeństwem klikniętego elementu.

W przykładzie: podświetlenie rodzeństwa na żółto:

$(this).siblings().css('background-color', 'yellow')

6. addClass() / removeClass()
$(this).addClass('active')
$('ul li').removeClass('active')


addClass() – dodaje klasę CSS do elementu (np. do podświetlenia klikniętego <li>).

removeClass() – usuwa klasę z innych elementów, aby tylko kliknięty element był aktywny.

7. find()
$('#div2').find('span')
$('#div2').find('a')


Szuka wszystkich potomków pasujących do selektora w obrębie wybranego elementu.

Przykłady:

$('#div2').find('span').css('color', 'red')
$('#div2').find('a').attr('target', '_blank')

8. map() + get()
$('#p3').parents().map(function(){ return this.tagName }).get()


map() – iteruje po wszystkich elementach jQuery i tworzy nową kolekcję wyników.

get() – konwertuje wynik jQuery na zwykłą tablicę JavaScript.

Używane do wyświetlania listy przodków lub dzieci elementu.

9. css()
.css('background-color', '#d4fcd4')
.css('border', '2px dotted red')


Ustawia właściwości CSS dla wybranych elementów.

Można ustawiać wiele właściwości naraz:

.css({color:'red', 'font-weight':'bold'})

10. attr()
$('#div2').find('a').attr('target','_blank')


Ustawia lub pobiera atrybuty HTML elementów.

Przykład: dodanie target="_blank" do linków.

11. stopPropagation()
e.stopPropagation()


Zatrzymuje „bąbelkowanie” zdarzenia do elementów nadrzędnych.

Dzięki temu kliknięcia w zagnieżdżone <li> nie uruchamiają zdarzeń rodziców.
