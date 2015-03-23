var boardImg = document.querySelector ('#board-image-tab object');
if (boardImg) {
	boardImg.style.height = boardImg.parentElement.parentElement.clientHeight - 60 + 'px';
	boardImg.style.margin =  "0 " + parseInt((boardImg.parentElement.parentElement.clientWidth - boardImg.width)/2) + "px";
}

var svgNS = "http://www.w3.org/2000/svg";

function createSVGNode (doc, nodeName, attrs) {
	var theNode = doc.createElementNS (svgNS, nodeName);
	for (var attrName in attrs) {
		theNode.setAttributeNS (null, attrName, attrs[attrName]);
	}
	return theNode;
}


// TODO: remove that
var pitch;
var fontSize;

function drawLabels (svgDoc, pinSelector, side, labels) {
	if (labels.constructor !== Array) {
		labels = [labels];
	}

	var labelOffset;
	var labelMinX = 0;
	var labelMaxX = 0;

	labels.forEach (function (labelMeta) {
		if (labelOffset) {
			labelMeta = Object.create (labelMeta);
			labelMeta.x = labelOffset.x;
			labelMeta.y = labelOffset.y;
		}
		labelOffset = labelForPin (svgDoc, pinSelector, side, labelMeta);
		if (side === 'right' && labelOffset.x > labelMaxX) {
			labelMaxX = labelOffset.x;
		}
		if (side !== 'right' && labelOffset.x < labelMinX) {
			labelMinX = labelOffset.x;
		}
	});

	// TODO: get actual adjustment to viewBox

	svgDoc.documentElement.setAttribute ("preserveAspectRatio", "xMinYMin meet");

	var viewBox = svgDoc.documentElement.getAttribute ('viewBox').split (' ');

	labelMinX = (Math.min (parseFloat (viewBox[0]), labelMinX - fontSize));
	labelMaxX = (Math.max (parseFloat (viewBox[2]), labelMaxX - fontSize));

	svgDoc.documentElement.setAttribute (
		'viewBox',
		[labelMinX, viewBox[1], labelMaxX, viewBox[3]].join (' ')
	);
	svgDoc.documentElement.setAttribute (
		'width',
		labelMaxX - labelMinX + pitch
	);
}


function labelForPin (svgDoc, pinSelector, side, labelMeta) {

	// var pinSelector = arguments.shift();

	var labelTitle = labelMeta.title;

	var connectorNode = svgDoc.querySelector ('[id^='+pinSelector+']');

	var pinX = labelMeta.x || parseFloat (connectorNode.getAttribute ('cx'));
	var pinY = labelMeta.y || parseFloat (connectorNode.getAttribute ('cy'));

	var g = createSVGNode (svgDoc, "g", {
		class: 'cuwire '+labelMeta.class
		// x: pinX+10,
		// y: pinY,
		// "font-size": fontSize,
		// fill: "white"
	});

	connectorNode.parentElement.insertBefore (g, connectorNode.nextSibling);

	var text = createSVGNode (svgDoc, "text", {
		x: pinX + (side === 'right' ? 1 : -1)*pitch,
		y: pinY,
		"font-size": fontSize,
		// fill: "white",
		"dominant-baseline": "central",
		"text-anchor": side === 'right' ? "start" : 'end'
	});

	text.textContent = labelTitle;

	g.appendChild (text);
	// connectorNode.parentElement.insertBefore (text, connectorNode.nextSibling);

	var bbox = text.getBBox();



	// text.setAttribute ('y', pinY + bbox.height / 2);

	// bbox = text.getBBox();

	var rect = createSVGNode (svgDoc, "rect", {
		x: bbox.x - fontSize / 2,
		y: bbox.y,
		width: bbox.width + fontSize,
		height: bbox.height,
		rx: fontSize/5,
		ry: fontSize/5,
		"stroke-width": fontSize / 10
	});

	// stroke="black" stroke-width="20" stroke-linecap="round"/>

	g.insertBefore (rect, text);
	// connectorNode.parentElement.insertBefore (rect, c25.nextSibling);

	var line = createSVGNode (svgDoc, "line", {
		x1: bbox.x - fontSize / 2 + (side === 'right' ? 0 : bbox.width),
		y1: bbox.y + bbox.height / 2,
		x2: pinX,
		y2: pinY,
		"stroke-width": fontSize/5,
	});

	g.insertBefore (line, rect);
	// c25.parentElement.insertBefore (line, c25.nextSibling);

	// g.appendChild (line);
	// g.appendChild (rect);
	// g.appendChild (text);

	// c25.parentElement.insertBefore (path, c25.nextSibling);

	return {
		x: bbox.x + (side === 'right' ? bbox.width : 0),
		bBoxX: bbox.x,
		bBoxWidth: bbox.width,
		y: pinY
	};

}

function showLabels (exclude) {

	exclude = exclude || {};

	var svgO = document.querySelector ('object');

	var sss = svgO.getSVGDocument ();

	[].slice.apply (sss.querySelectorAll ('g.cuwire')).forEach (function (node) {
		node.parentNode.removeChild (node);
	});

	// TODO: get names from: https://github.com/fritzing/fritzing-parts/blob/master/core/Arduino-Pro-Mini-v13-a4%2B5.fzp

	// TODO: get sibling nodes
	var c25 = sss.querySelector ('[id^=connector25]');

	var c26 = sss.querySelector ('[id^=connector26]');

	pitch = parseFloat (c26.getAttribute ('cy')) - parseFloat (c25.getAttribute ('cy'));

	fontSize = pitch * .65;

	var req = new XMLHttpRequest ();
	req.open('GET', 'pro.json', true);
	req.addEventListener ('load', function() {
		if (req.status == 200) {
			var data = JSON.parse (req.responseText);
			Object.keys (data).forEach (function (connector) {
				var side = data[connector].left ? 'left' : 'right';
				var fnList = data[connector].functions.filter (function (fn) {
					if (fn["class"] && !(fn["class"] in exclude)) {
						return true;
					}
				});
				drawLabels (sss, connector, side, fnList);
			});
		}

	});
	req.send(null);


}




document.addEventListener("DOMContentLoaded", function(event) {
	var svgO = document.querySelector ('object');
	svgO.addEventListener ('load', function () {

		var svgDoc = svgO.getSVGDocument();
		var linkElm = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
		linkElm.setAttribute("href", "embed.css");
		linkElm.setAttribute("type", "text/css");
		linkElm.setAttribute("rel", "stylesheet");


		var defs = svgDoc.querySelector ('defs');
		if (!defs) {
			defs = createSVGNode (svgDoc, "defs");
			svgDoc.documentElement.insertBefore (defs, svgDoc.documentElement.firstElementChild);
		}

		defs.appendChild(linkElm);

		showLabels();
	});

});
