$(document).ready(function () {
	$('#p1').parent().css('background-color', '#cce5ff')

	$('#p2').parents().css('border', '2px dotted red')

	$('#div1').children().css('background-color', '#d4fcd4')

	$('ul').on('click', 'li', function (e) {
		e.stopPropagation()

		$('ul li').css('background-color', '')
		$('ul li').removeClass('active')

		$(this).siblings().css('background-color', 'yellow')

		$(this).addClass('active')
	})

	$('#div2').find('span').css('background-color', 'red')
	$('#div2').find('a').attr('target', '_blank')

	$('#showParents').click(function () {
		let przodkowie = $('#p3')
			.parents()
			.map(function () {
				return this.tagName + (this.id ? ' (#' + this.id + ')' : '')
			})
			.get()

		alert('Przodkowie elementu #p3:\n\n' + przodkowie.join(' → '))
	})

	$('#showChildren').click(function () {
		let dzieci = $('#div1')
			.children()
			.map(function () {
				return this.tagName + (this.id ? ' (#' + this.id + ')' : '')
			})
			.get()

		alert('Dzieci elementu #div1:\n\n' + dzieci.join('\n'))
	})
})
