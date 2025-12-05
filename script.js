document.addEventListener('DOMContentLoaded', () => {
	// Смена сноски в заголовке на главной при наведении
	const heading = document.getElementById('mainHeading');
	const remark = document.getElementById('hoverRemark');

	const remarks = [
		"* Если электричка отправилась с того пути",
		"* Если ветер попутный",
		"* Время в пути может слегка варьироваться",
		"* 40 минут туда, 40 обратно",
	];

	const setRemark = () => {
		const text = remarks[Math.floor(Math.random() * remarks.length)];
		remark.innerText = text;
	}
	if (heading && remark) {
		setRemark();
		heading.addEventListener('mouseenter', setRemark);
	}

	// Свечение курсора
	const glowElement = document.getElementById('mouseGlow');

	const showGlow = () => {
		glowElement.style.opacity = '1';
		visible = true;
	}
	if (glowElement) {
		showGlow();
		document.addEventListener('mousemove', (e) => {
			glowElement.style.left = `${e.clientX}px`;
			glowElement.style.top = `${e.clientY}px`;
		});

		document.addEventListener('keydown', (e) => {
			if (e.ctrlKey) return;
			const glowElement = document.getElementById('mouseGlow');
			glowElement.classList.add('boost');
		});
		document.addEventListener('keyup', (e) => {
			if (e.ctrlKey) return;
			const glowElement = document.getElementById('mouseGlow');
			glowElement.classList.remove('boost');
		});
	}
	const dim = document.getElementById('pageDim');

	const highlightable = document.querySelectorAll(".card, .step-number");

	const clearExistingHighlight = () => {
		dim.classList.remove('visible');
		if (lastTarget) {
			lastTarget.classList.remove('focused-highlight');
			lastTarget = null;
		}
	}
	// Выделение случайного элемента
	let dimTimeout = null;
	let lastTarget = null;

	const pickOne = () => {
		return highlightable[Math.floor(Math.random() * highlightable.length)];
	}
	if (dim) {
		document.addEventListener('keydown', (e) => {
			if (e.key !== 'w') return;
			clearExistingHighlight();

			const target = pickOne();
			lastTarget = target;

			dim.classList.add('visible');
			lastTarget.classList.add('focused-highlight');

			lastTarget.scrollIntoView({
				block: "center"
			});

			if (dimTimeout) {
				clearTimeout(dimTimeout);
				dimTimeout = null;
			}

			dimTimeout = setTimeout(() => {
				clearExistingHighlight();
				dimTimeout = null;
			}, 1200);
		});
	}
});

