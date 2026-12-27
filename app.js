
(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?module.exports=factory():typeof define==="function"&&define.amd?define(factory):(global=global||self,global.morphdom=factory())})(this,function(){"use strict";var DOCUMENT_FRAGMENT_NODE=11;function morphAttrs(fromNode,toNode){var toNodeAttrs=toNode.attributes;var attr;var attrName;var attrNamespaceURI;var attrValue;var fromValue;if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE||fromNode.nodeType===DOCUMENT_FRAGMENT_NODE){return}for(var i=toNodeAttrs.length-1;i>=0;i--){attr=toNodeAttrs[i];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;attrValue=attr.value;if(attrNamespaceURI){attrName=attr.localName||attrName;fromValue=fromNode.getAttributeNS(attrNamespaceURI,attrName);if(fromValue!==attrValue){if(attr.prefix==="xmlns"){attrName=attr.name}fromNode.setAttributeNS(attrNamespaceURI,attrName,attrValue)}}else{fromValue=fromNode.getAttribute(attrName);if(fromValue!==attrValue){fromNode.setAttribute(attrName,attrValue)}}}var fromNodeAttrs=fromNode.attributes;for(var d=fromNodeAttrs.length-1;d>=0;d--){attr=fromNodeAttrs[d];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;if(attrNamespaceURI){attrName=attr.localName||attrName;if(!toNode.hasAttributeNS(attrNamespaceURI,attrName)){fromNode.removeAttributeNS(attrNamespaceURI,attrName)}}else{if(!toNode.hasAttribute(attrName)){fromNode.removeAttribute(attrName)}}}}var range;var NS_XHTML="http://www.w3.org/1999/xhtml";var doc=typeof document==="undefined"?undefined:document;var HAS_TEMPLATE_SUPPORT=!!doc&&"content"in doc.createElement("template");var HAS_RANGE_SUPPORT=!!doc&&doc.createRange&&"createContextualFragment"in doc.createRange();function createFragmentFromTemplate(str){var template=doc.createElement("template");template.innerHTML=str;return template.content.childNodes[0]}function createFragmentFromRange(str){if(!range){range=doc.createRange();range.selectNode(doc.body)}var fragment=range.createContextualFragment(str);return fragment.childNodes[0]}function createFragmentFromWrap(str){var fragment=doc.createElement("body");fragment.innerHTML=str;return fragment.childNodes[0]}function toElement(str){str=str.trim();if(HAS_TEMPLATE_SUPPORT){return createFragmentFromTemplate(str)}else if(HAS_RANGE_SUPPORT){return createFragmentFromRange(str)}return createFragmentFromWrap(str)}function compareNodeNames(fromEl,toEl){var fromNodeName=fromEl.nodeName;var toNodeName=toEl.nodeName;var fromCodeStart,toCodeStart;if(fromNodeName===toNodeName){return true}fromCodeStart=fromNodeName.charCodeAt(0);toCodeStart=toNodeName.charCodeAt(0);if(fromCodeStart<=90&&toCodeStart>=97){return fromNodeName===toNodeName.toUpperCase()}else if(toCodeStart<=90&&fromCodeStart>=97){return toNodeName===fromNodeName.toUpperCase()}else{return false}}function createElementNS(name,namespaceURI){return!namespaceURI||namespaceURI===NS_XHTML?doc.createElement(name):doc.createElementNS(namespaceURI,name)}function moveChildren(fromEl,toEl){var curChild=fromEl.firstChild;while(curChild){var nextChild=curChild.nextSibling;toEl.appendChild(curChild);curChild=nextChild}return toEl}function syncBooleanAttrProp(fromEl,toEl,name){if(fromEl[name]!==toEl[name]){fromEl[name]=toEl[name];if(fromEl[name]){fromEl.setAttribute(name,"")}else{fromEl.removeAttribute(name)}}}var specialElHandlers={OPTION:function(fromEl,toEl){var parentNode=fromEl.parentNode;if(parentNode){var parentName=parentNode.nodeName.toUpperCase();if(parentName==="OPTGROUP"){parentNode=parentNode.parentNode;parentName=parentNode&&parentNode.nodeName.toUpperCase()}if(parentName==="SELECT"&&!parentNode.hasAttribute("multiple")){if(fromEl.hasAttribute("selected")&&!toEl.selected){fromEl.setAttribute("selected","selected");fromEl.removeAttribute("selected")}parentNode.selectedIndex=-1}}syncBooleanAttrProp(fromEl,toEl,"selected")},INPUT:function(fromEl,toEl){syncBooleanAttrProp(fromEl,toEl,"checked");syncBooleanAttrProp(fromEl,toEl,"disabled");if(fromEl.value!==toEl.value){fromEl.value=toEl.value}if(!toEl.hasAttribute("value")){fromEl.removeAttribute("value")}},TEXTAREA:function(fromEl,toEl){var newValue=toEl.value;if(fromEl.value!==newValue){fromEl.value=newValue}var firstChild=fromEl.firstChild;if(firstChild){var oldValue=firstChild.nodeValue;if(oldValue==newValue||!newValue&&oldValue==fromEl.placeholder){return}firstChild.nodeValue=newValue}},SELECT:function(fromEl,toEl){if(!toEl.hasAttribute("multiple")){var selectedIndex=-1;var i=0;var curChild=fromEl.firstChild;var optgroup;var nodeName;while(curChild){nodeName=curChild.nodeName&&curChild.nodeName.toUpperCase();if(nodeName==="OPTGROUP"){optgroup=curChild;curChild=optgroup.firstChild;if(!curChild){curChild=optgroup.nextSibling;optgroup=null}}else{if(nodeName==="OPTION"){if(curChild.hasAttribute("selected")){selectedIndex=i;break}i++}curChild=curChild.nextSibling;if(!curChild&&optgroup){curChild=optgroup.nextSibling;optgroup=null}}}fromEl.selectedIndex=selectedIndex}}};var ELEMENT_NODE=1;var DOCUMENT_FRAGMENT_NODE$1=11;var TEXT_NODE=3;var COMMENT_NODE=8;function noop(){}function defaultGetNodeKey(node){if(node){return node.getAttribute&&node.getAttribute("id")||node.id}}function morphdomFactory(morphAttrs){return function morphdom(fromNode,toNode,options){if(!options){options={}}if(typeof toNode==="string"){if(fromNode.nodeName==="#document"||fromNode.nodeName==="HTML"){var toNodeHtml=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeHtml}else if(fromNode.nodeName==="BODY"){var toNodeBody=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeBody;var bodyElement=toNode.querySelector("body");if(bodyElement){toNode=bodyElement}}else{toNode=toElement(toNode)}}else if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE$1){toNode=toNode.firstElementChild}var getNodeKey=options.getNodeKey||defaultGetNodeKey;var onBeforeNodeAdded=options.onBeforeNodeAdded||noop;var onNodeAdded=options.onNodeAdded||noop;var onBeforeElUpdated=options.onBeforeElUpdated||noop;var onElUpdated=options.onElUpdated||noop;var onBeforeNodeDiscarded=options.onBeforeNodeDiscarded||noop;var onNodeDiscarded=options.onNodeDiscarded||noop;var onBeforeElChildrenUpdated=options.onBeforeElChildrenUpdated||noop;var skipFromChildren=options.skipFromChildren||noop;var addChild=options.addChild||function(parent,child){return parent.appendChild(child)};var childrenOnly=options.childrenOnly===true;var fromNodesLookup=Object.create(null);var keyedRemovalList=[];function addKeyedRemoval(key){keyedRemovalList.push(key)}function walkDiscardedChildNodes(node,skipKeyedNodes){if(node.nodeType===ELEMENT_NODE){var curChild=node.firstChild;while(curChild){var key=undefined;if(skipKeyedNodes&&(key=getNodeKey(curChild))){addKeyedRemoval(key)}else{onNodeDiscarded(curChild);if(curChild.firstChild){walkDiscardedChildNodes(curChild,skipKeyedNodes)}}curChild=curChild.nextSibling}}}function removeNode(node,parentNode,skipKeyedNodes){if(onBeforeNodeDiscarded(node)===false){return}if(parentNode){parentNode.removeChild(node)}onNodeDiscarded(node);walkDiscardedChildNodes(node,skipKeyedNodes)}function indexTree(node){if(node.nodeType===ELEMENT_NODE||node.nodeType===DOCUMENT_FRAGMENT_NODE$1){var curChild=node.firstChild;while(curChild){var key=getNodeKey(curChild);if(key){fromNodesLookup[key]=curChild}indexTree(curChild);curChild=curChild.nextSibling}}}indexTree(fromNode);function handleNodeAdded(el){onNodeAdded(el);var curChild=el.firstChild;while(curChild){var nextSibling=curChild.nextSibling;var key=getNodeKey(curChild);if(key){var unmatchedFromEl=fromNodesLookup[key];if(unmatchedFromEl&&compareNodeNames(curChild,unmatchedFromEl)){curChild.parentNode.replaceChild(unmatchedFromEl,curChild);morphEl(unmatchedFromEl,curChild)}else{handleNodeAdded(curChild)}}else{handleNodeAdded(curChild)}curChild=nextSibling}}function cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey){while(curFromNodeChild){var fromNextSibling=curFromNodeChild.nextSibling;if(curFromNodeKey=getNodeKey(curFromNodeChild)){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}}function morphEl(fromEl,toEl,childrenOnly){var toElKey=getNodeKey(toEl);if(toElKey){delete fromNodesLookup[toElKey]}if(!childrenOnly){var beforeUpdateResult=onBeforeElUpdated(fromEl,toEl);if(beforeUpdateResult===false){return}else if(beforeUpdateResult instanceof HTMLElement){fromEl=beforeUpdateResult;indexTree(fromEl)}morphAttrs(fromEl,toEl);onElUpdated(fromEl);if(onBeforeElChildrenUpdated(fromEl,toEl)===false){return}}if(fromEl.nodeName!=="TEXTAREA"){morphChildren(fromEl,toEl)}else{specialElHandlers.TEXTAREA(fromEl,toEl)}}function morphChildren(fromEl,toEl){var skipFrom=skipFromChildren(fromEl,toEl);var curToNodeChild=toEl.firstChild;var curFromNodeChild=fromEl.firstChild;var curToNodeKey;var curFromNodeKey;var fromNextSibling;var toNextSibling;var matchingFromEl;outer:while(curToNodeChild){toNextSibling=curToNodeChild.nextSibling;curToNodeKey=getNodeKey(curToNodeChild);while(!skipFrom&&curFromNodeChild){fromNextSibling=curFromNodeChild.nextSibling;if(curToNodeChild.isSameNode&&curToNodeChild.isSameNode(curFromNodeChild)){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}curFromNodeKey=getNodeKey(curFromNodeChild);var curFromNodeType=curFromNodeChild.nodeType;var isCompatible=undefined;if(curFromNodeType===curToNodeChild.nodeType){if(curFromNodeType===ELEMENT_NODE){if(curToNodeKey){if(curToNodeKey!==curFromNodeKey){if(matchingFromEl=fromNodesLookup[curToNodeKey]){if(fromNextSibling===matchingFromEl){isCompatible=false}else{fromEl.insertBefore(matchingFromEl,curFromNodeChild);if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=matchingFromEl;curFromNodeKey=getNodeKey(curFromNodeChild)}}else{isCompatible=false}}}else if(curFromNodeKey){isCompatible=false}isCompatible=isCompatible!==false&&compareNodeNames(curFromNodeChild,curToNodeChild);if(isCompatible){morphEl(curFromNodeChild,curToNodeChild)}}else if(curFromNodeType===TEXT_NODE||curFromNodeType==COMMENT_NODE){isCompatible=true;if(curFromNodeChild.nodeValue!==curToNodeChild.nodeValue){curFromNodeChild.nodeValue=curToNodeChild.nodeValue}}}if(isCompatible){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}if(curToNodeKey&&(matchingFromEl=fromNodesLookup[curToNodeKey])&&compareNodeNames(matchingFromEl,curToNodeChild)){if(!skipFrom){addChild(fromEl,matchingFromEl)}morphEl(matchingFromEl,curToNodeChild)}else{var onBeforeNodeAddedResult=onBeforeNodeAdded(curToNodeChild);if(onBeforeNodeAddedResult!==false){if(onBeforeNodeAddedResult){curToNodeChild=onBeforeNodeAddedResult}if(curToNodeChild.actualize){curToNodeChild=curToNodeChild.actualize(fromEl.ownerDocument||doc)}addChild(fromEl,curToNodeChild);handleNodeAdded(curToNodeChild)}}curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling}cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey);var specialElHandler=specialElHandlers[fromEl.nodeName];if(specialElHandler){specialElHandler(fromEl,toEl)}}var morphedNode=fromNode;var morphedNodeType=morphedNode.nodeType;var toNodeType=toNode.nodeType;if(!childrenOnly){if(morphedNodeType===ELEMENT_NODE){if(toNodeType===ELEMENT_NODE){if(!compareNodeNames(fromNode,toNode)){onNodeDiscarded(fromNode);morphedNode=moveChildren(fromNode,createElementNS(toNode.nodeName,toNode.namespaceURI))}}else{morphedNode=toNode}}else if(morphedNodeType===TEXT_NODE||morphedNodeType===COMMENT_NODE){if(toNodeType===morphedNodeType){if(morphedNode.nodeValue!==toNode.nodeValue){morphedNode.nodeValue=toNode.nodeValue}return morphedNode}else{morphedNode=toNode}}}if(morphedNode===toNode){onNodeDiscarded(fromNode)}else{if(toNode.isSameNode&&toNode.isSameNode(morphedNode)){return}morphEl(morphedNode,toNode,childrenOnly);if(keyedRemovalList){for(var i=0,len=keyedRemovalList.length;i<len;i++){var elToRemove=fromNodesLookup[keyedRemovalList[i]];if(elToRemove){removeNode(elToRemove,elToRemove.parentNode,false)}}}}if(!childrenOnly&&morphedNode!==fromNode&&fromNode.parentNode){if(morphedNode.actualize){morphedNode=morphedNode.actualize(fromNode.ownerDocument||doc)}fromNode.parentNode.replaceChild(morphedNode,fromNode)}return morphedNode}}var morphdom=morphdomFactory(morphAttrs);return morphdom});
(function () {
var TPL = {"t":"root","c":[{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["id",["topo"]],["style",["width:100%; background:#0B0B0E; color:#F1F2F5; font-family:'Inter',system-ui,sans-serif; overflow-x:hidden"]]],"c":[{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"header","a":[["class",["zj-hdr"]],["style",["border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; max-width:1200px; margin:0 auto; padding:14px 24px; box-sizing:border-box"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#topo"]],["onClick",[{"h":"goTop"}]],["style",["display:flex; align-items:center"]]],"c":[{"t":"el","tag":"img","a":[["class",["zj-logo"]],["src",["img/89d5d86df76da97d735ba2703e56fb09.png"]],["alt",["Zawaj"]],["style",["height:44px; width:auto; display:block"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"nav","a":[["class",["zj-nav"]],["aria-label",["Principal"]],["style",["display:flex; flex-wrap:wrap; gap:6px 24px; font-size:15px; font-weight:500"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#producoes"]],["onClick",[{"h":"goProd"}]],["style",["color:#D5D7DF; text-decoration:none"]]],"c":[{"t":"text","p":["Produções"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#como-funciona"]],["onClick",[{"h":"goComo"}]],["style",["color:#D5D7DF; text-decoration:none"]]],"c":[{"t":"text","p":["Como funciona"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#personalizados"]],["onClick",[{"h":"goPers"}]],["style",["color:#D5D7DF; text-decoration:none"]]],"c":[{"t":"text","p":["Personalizados"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#colecao"]],["onClick",[{"h":"goAut"}]],["style",["color:#D5D7DF; text-decoration:none"]]],"c":[{"t":"text","p":["Coleção Zawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#duvidas"]],["onClick",[{"h":"goDuv"}]],["style",["color:#D5D7DF; text-decoration:none"]]],"c":[{"t":"text","p":["Dúvidas"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:10px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cartHasItems"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#carrinho"]],["onClick",[{"h":"goCart"}]],["style",["display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 16px; box-sizing:border-box; border:2px solid #A78BFA; border-radius:10px; color:#F1F2F5; text-decoration:none; font-weight:600; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"circle","a":[["cx",["9"]],["cy",["21"]],["r",["1"]]],"c":[]},{"t":"el","tag":"circle","a":[["cx",["20"]],["cy",["21"]],["r",["1"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"]]],"c":[]}]},{"t":"text","p":["\nCarrinho ",{"h":"cartCountLabel"},"\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["class",["zj-hdr-social"]],["href",["https://www.instagram.com/estampariazawaj/"]],["style",["display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 16px; box-sizing:border-box; border:2px solid #3A3A47; border-radius:10px; color:#F1F2F5; text-decoration:none; font-weight:600; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"rect","a":[["x",["2"]],["y",["2"]],["width",["20"]],["height",["20"]],["rx",["5"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["17.5"]],["y1",["6.5"]],["x2",["17.51"]],["y2",["6.5"]]],"c":[]}]},{"t":"text","p":["\nInstagram\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["class",["zj-hdr-social"]],["href",[{"h":"waLink"}]],["style",["display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 16px; box-sizing:border-box; border-radius:10px; background:#25D366; color:#06210F; text-decoration:none; font-weight:700; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]]],"c":[]}]},{"t":"text","p":["\nWhatsApp\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-fab"]],["style",["position:fixed; right:16px; bottom:20px; z-index:900; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["https://www.instagram.com/estampariazawaj/"]],["aria-label",["Instagram da Zawaj"]],["style",["width:56px; height:56px; border-radius:999px; display:flex; align-items:center; justify-content:center; color:#FFFFFF; text-decoration:none; background:radial-gradient(circle at 30% 107%, #FDF497 0%, #FD5949 45%, #D6249F 60%, #285AEB 90%); box-shadow:0 6px 18px rgba(0,0,0,0.45)"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["26"]],["height",["26"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"rect","a":[["x",["2"]],["y",["2"]],["width",["20"]],["height",["20"]],["rx",["5"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["17.5"]],["y1",["6.5"]],["x2",["17.51"]],["y2",["6.5"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"waLink"}]],["aria-label",["Falar no WhatsApp"]],["style",["width:60px; height:60px; border-radius:999px; display:flex; align-items:center; justify-content:center; color:#FFFFFF; text-decoration:none; background:#25D366; box-shadow:0 6px 18px rgba(0,0,0,0.45)"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["28"]],["height",["28"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["inicio"]],["aria-roledescription",["carrossel"]],["aria-label",["Destaques"]],["onMouseEnter",[{"h":"heroEnter"}]],["onMouseLeave",[{"h":"heroLeave"}]],["onTouchStart",[{"h":"heroTouchStart"}]],["onTouchEnd",[{"h":"heroTouchEnd"}]],["style",["position:relative; overflow:hidden; background:#0B0B0E; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-hero"]],["style",["position:relative; display:grid"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"slides"}]],["as",["sl"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["role",["group"]],["aria-roledescription",["slide"]],["aria-label",[{"h":"sl.pos"}]],["aria-hidden",[{"h":"sl.hidden"}]],["style",["grid-area:1 / 1; position:relative; min-height:100%; overflow:hidden; transition:opacity 0.8s ease, visibility 0.8s; opacity:",{"h":"sl.opacity"},"; visibility:",{"h":"sl.vis"},"; z-index:",{"h":"sl.zi"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["class",["zj-desk"]],["src",[{"h":"sl.desk"}]],["alt",[]],["style",["position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:right top"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["class",["zj-mob"]],["src",[{"h":"sl.mob"}]],["alt",[]],["style",["position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center top"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-hero-shade"]],["style",["position:absolute; inset:0"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-hero-copy"]],["style",["position:relative; max-width:1200px; min-height:100%; margin:0 auto; padding:56px 24px 80px; box-sizing:border-box; display:flex; flex-direction:column; gap:18px; ",{"h":"sl.copyStyle"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":[{"h":"sl.eyebrow"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"sl.isFirst"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h1","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:clamp(44px, 5.2vw, 72px); line-height:0.95; text-transform:uppercase; letter-spacing:0.01em; max-width:460px"]]],"c":[{"t":"text","p":[{"h":"sl.title"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"sl.notFirst"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:clamp(44px, 5.2vw, 72px); line-height:0.95; text-transform:uppercase; letter-spacing:0.01em; max-width:460px"]]],"c":[{"t":"text","p":[{"h":"sl.title"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"ul","a":[["aria-label",["Tipos de camisa"]],["style",["margin:0; padding:0; list-style:none; display:flex; flex-wrap:wrap; gap:8px; max-width:460px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"sl.tipos"}]],["as",["tp"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:6px 12px; border-radius:999px; background:rgba(124,58,237,0.28); border:1px solid rgba(167,139,250,0.6); color:#E9E3FF; font-size:14px; font-weight:600; line-height:1.2"]]],"c":[{"t":"text","p":[{"h":"tp.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:18px; line-height:1.55; color:#D5D7DF; max-width:430px"]]],"c":[{"t":"text","p":[{"h":"sl.text"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:12px; margin-top:4px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"sl.href"}]],["onClick",[{"h":"sl.go"}]],["tabindex",[{"h":"sl.tab"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 28px; box-sizing:border-box; border-radius:12px; background:#7C3AED; color:#FFFFFF; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":[{"h":"sl.cta"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"sl.href2"}]],["onClick",[{"h":"sl.go2"}]],["tabindex",[{"h":"sl.tab"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 24px; box-sizing:border-box; border-radius:12px; border:2px solid rgba(241,242,245,0.55); background:rgba(11,11,14,0.35); color:#F1F2F5; font-weight:700; font-size:16px; text-decoration:none"]]],"c":[{"t":"text","p":[{"h":"sl.cta2"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["position:absolute; left:0; right:0; bottom:22px; z-index:5; pointer-events:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:0 24px; box-sizing:border-box; display:flex; align-items:center; justify-content:space-between; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; align-items:center; gap:2px; pointer-events:auto"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"heroDots"}]],["as",["d"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"d.pick"}]],["aria-label",[{"h":"d.label"}]],["aria-current",[{"h":"d.current"}]],["style",["width:40px; height:40px; padding:0; border:0; background:transparent; cursor:pointer; display:flex; align-items:center; justify-content:center"]]],"c":[{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:block; height:10px; border-radius:999px; transition:width 0.3s ease, background 0.3s ease; ",{"h":"d.style"}]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"heroToggle"}]],["aria-label",[{"h":"heroToggleLabel"}]],["style",["width:40px; height:40px; margin-left:4px; padding:0; border:0; background:transparent; color:#C9CBD4; cursor:pointer; display:flex; align-items:center; justify-content:center"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"heroPlaying"}]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["16"]],["height",["16"]],["viewBox",["0 0 24 24"]],["fill",["currentColor"]]],"c":[{"t":"el","tag":"rect","a":[["x",["6"]],["y",["4"]],["width",["4"]],["height",["16"]],["rx",["1"]]],"c":[]},{"t":"el","tag":"rect","a":[["x",["14"]],["y",["4"]],["width",["4"]],["height",["16"]],["rx",["1"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"heroStopped"}]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["16"]],["height",["16"]],["viewBox",["0 0 24 24"]],["fill",["currentColor"]]],"c":[{"t":"el","tag":"polygon","a":[["points",["7 4 20 12 7 20 7 4"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; gap:10px; pointer-events:auto"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"heroPrev"}]],["aria-label",["Destaque anterior"]],["style",["width:48px; height:48px; border-radius:999px; border:2px solid #3A3A47; background:rgba(11,11,14,0.75); color:#F1F2F5; cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["15 18 9 12 15 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"heroNext"}]],["aria-label",["Próximo destaque"]],["style",["width:48px; height:48px; border-radius:999px; border:2px solid #3A3A47; background:rgba(11,11,14,0.75); color:#F1F2F5; cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["9 18 15 12 9 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["orcamento"]],["aria-labelledby",["orc-titulo"]],["style",["background:#101015; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:32px 24px; box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:flex-end; gap:18px 24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 230px; min-width:0; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["id",["orc-titulo"]],["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:32px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Orçamento rápido"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":["Preencha e continue a conversa no WhatsApp."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:999 1 640px; min-width:0; display:flex; flex-wrap:wrap; align-items:flex-end; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 200px; min-width:0; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["q-nome"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Nome, empresa ou equipe"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["q-nome"]],["type",["text"]],["placeholder",["Ex.: Academia Força"]],["value",[{"h":"qNome"}]],["onInput",[{"h":"setQNome"}]],["style",["height:52px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 200px; min-width:0; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["q-data"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Data do evento (se tiver)"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["q-data"]],["type",["text"]],["placeholder",["Ex.: 20/01"]],["value",[{"h":"qData"}]],["onInput",[{"h":"setQData"}]],["style",["height:52px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:0 1 150px; min-width:0; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["q-qtd"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Quantidade aproximada"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["q-qtd"]],["type",["text"]],["inputmode",["numeric"]],["placeholder",["Ex.: 30"]],["value",[{"h":"qQtd"}]],["onInput",[{"h":"setQQtd"}]],["style",["height:52px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"quickWaHref"}]],["style",["flex:1 1 220px; display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:52px; padding:0 22px; box-sizing:border-box; border-radius:12px; background:#25D366; color:#06210F; font-weight:800; font-size:16px; text-decoration:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]]],"c":[]}]},{"t":"text","p":["\nPedir orçamento\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["para-quem"]],["style",["max-width:1200px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:760px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Para quem fazemos"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["A camisa certa para cada time"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Da academia à empresa, do evento de fim de ano à marca própria: criamos camisas com a identidade de quem vai vestir."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"publicos"}]],["as",["pq"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"pq.href"}]],["onClick",[{"h":"pq.go"}]],["style",["display:flex; flex-direction:column; overflow:hidden; border-radius:18px; background:#14141A; border:1px solid #2A2A34; color:#F1F2F5; text-decoration:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["aspect-ratio:4 / 3; background:",{"h":"pq.bg"},"; display:flex; align-items:center; justify-content:center; overflow:hidden"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"pq.hasImg"}]]],"c":[{"t":"el","tag":"img","a":[["src",[{"h":"pq.img"}]],["alt",[]],["loading",["lazy"]],["style",["width:100%; height:100%; object-fit:contain; display:block"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"pq.noImg"}]]],"c":[{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:44px; color:rgba(241,242,245,0.85)"]]],"c":[{"t":"text","p":[{"h":"pq.initial"}]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["padding:16px 18px 18px; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:18px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"pq.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"pq.desc"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["margin-top:4px; font-size:14px; font-weight:700; color:#C4B5FD"]]],"c":[{"t":"text","p":[{"h":"pq.cta"}," →"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["como-funciona"]],["style",["background:#101015; border-top:1px solid #22222B; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:760px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Simples e sem complicação"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Como funciona"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Do pedido de 1 peça aos lotes para equipes, eventos e empresas."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"ol","a":[["style",["margin:0; padding:0; list-style:none; display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["flex:1 1 190px; min-width:0; display:flex; flex-direction:column; gap:12px; padding:22px; box-sizing:border-box; background:#14141A; border:1px solid #2A2A34; border-radius:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#2B2150; color:#C4B5FD; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px"]]],"c":[{"t":"text","p":["1"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700"]]],"c":[{"t":"text","p":["Ideia e orçamento"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Mande a sua ideia (logo, imagem, tema ou frase) e a quantidade pelo WhatsApp."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["flex:1 1 190px; min-width:0; display:flex; flex-direction:column; gap:12px; padding:22px; box-sizing:border-box; background:#14141A; border:1px solid #2A2A34; border-radius:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#2B2150; color:#C4B5FD; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px"]]],"c":[{"t":"text","p":["2"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700"]]],"c":[{"t":"text","p":["Criação da arte"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Criamos uma arte exclusiva ou adaptamos a que você já tem. Para criar, pedimos um sinal de R$ 50, descontado do pedido."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["flex:1 1 190px; min-width:0; display:flex; flex-direction:column; gap:12px; padding:22px; box-sizing:border-box; background:#14141A; border:1px solid #2A2A34; border-radius:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#2B2150; color:#C4B5FD; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px"]]],"c":[{"t":"text","p":["3"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700"]]],"c":[{"t":"text","p":["Aprovação e escolha"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Você aprova a arte, escolhe o modelo e o tecido e confirma os tamanhos."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["flex:1 1 190px; min-width:0; display:flex; flex-direction:column; gap:12px; padding:22px; box-sizing:border-box; background:#14141A; border:1px solid #2A2A34; border-radius:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#2B2150; color:#C4B5FD; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px"]]],"c":[{"t":"text","p":["4"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700"]]],"c":[{"t":"text","p":["Produção"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Com o sinal de 60%, produzimos e conferimos cada peça. Prazo médio de 10 dias."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["flex:1 1 190px; min-width:0; display:flex; flex-direction:column; gap:12px; padding:22px; box-sizing:border-box; background:#14141A; border:1px solid #2A2A34; border-radius:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#2B2150; color:#C4B5FD; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px"]]],"c":[{"t":"text","p":["5"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700"]]],"c":[{"t":"text","p":["Entrega"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Com o pedido pronto, você paga os 40% restantes e nós entregamos em Fortaleza ou enviamos para todo o Brasil."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#personalizados"]],["onClick",[{"h":"goPers"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 28px; box-sizing:border-box; border-radius:12px; background:#7C3AED; color:#FFFFFF; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["Montar meu pedido"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"waLink"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 26px; box-sizing:border-box; border-radius:12px; border:2px solid #A78BFA; color:#F1F2F5; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["Falar no WhatsApp"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["modelos"]],["style",["max-width:1200px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:760px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Modelos e tecidos"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Camisas que vestem o seu time"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Escolha a modelagem e o tecido certos para o uso: treino, trabalho, evento ou dia a dia."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:18px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"modeloCards"}]],["as",["mc"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"article","a":[["style",["display:flex; flex-direction:column; overflow:hidden; border-radius:20px; background:#14141A; border:1px solid #2A2A34"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"mc.img"}]],["alt",[{"h":"mc.label"}]],["loading",["lazy"]],["style",["width:100%; aspect-ratio:1 / 1; display:block; ",{"h":"mc.imgStyle"}]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["padding:20px 22px 22px; display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"mc.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"mc.desc"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; color:#D5D7DF"]]],"c":[{"t":"el","tag":"strong","a":[["style",["color:#C4B5FD"]]],"c":[{"t":"text","p":["Técnicas:"]}]},{"t":"text","p":[" ",{"h":"mc.tecnicas"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:18px; font-weight:700"]]],"c":[{"t":"text","p":["Tecidos"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"ul","a":[["style",["margin:0; padding:0; list-style:none; display:flex; flex-wrap:wrap; gap:10px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:10px 16px; border-radius:999px; background:#17171E; border:1px solid #2A2A34; font-size:15px"]]],"c":[{"t":"text","p":["Algodão fio 30 penteado premium"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:10px 16px; border-radius:999px; background:#17171E; border:1px solid #2A2A34; font-size:15px"]]],"c":[{"t":"text","p":["Dry fit"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:10px 16px; border-radius:999px; background:#17171E; border:1px solid #2A2A34; font-size:15px"]]],"c":[{"t":"text","p":["Dry fit em poliamida"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:10px 16px; border-radius:999px; background:#17171E; border:1px solid #2A2A34; font-size:15px"]]],"c":[{"t":"text","p":["Com proteção UV"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"li","a":[["style",["padding:10px 16px; border-radius:999px; background:#17171E; border:1px solid #2A2A34; font-size:15px"]]],"c":[{"t":"text","p":["Manga curta ou longa"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["tecnicas"]],["style",["background:#101015; border-top:1px solid #22222B; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:760px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Prazo e quantidade"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Quanto maior a quantidade, melhor o preço"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["O valor depende da quantidade, do modelo, do tecido e da arte. Você recebe um orçamento claro no WhatsApp antes de fechar."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 220px; min-width:0; display:flex; flex-direction:column; gap:6px; padding:22px; box-sizing:border-box; border-radius:18px; background:#1E1838; border:1px solid #3B2F6B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#C4B5FD"]]],"c":[{"t":"text","p":["Prazo médio"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["10 dias"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#D5D7DF"]]],"c":[{"t":"text","p":["Para DTF, silk e sublimação. Confirmamos o prazo no orçamento."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 220px; min-width:0; display:flex; flex-direction:column; gap:6px; padding:22px; box-sizing:border-box; border-radius:18px; background:#1E1838; border:1px solid #3B2F6B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#C4B5FD"]]],"c":[{"t":"text","p":["Pedido mínimo"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["A partir de 1 peça"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#D5D7DF"]]],"c":[{"t":"text","p":["Em DTF. Silk e sublimação a partir de 10 peças da mesma estampa."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 220px; min-width:0; display:flex; flex-direction:column; gap:6px; padding:22px; box-sizing:border-box; border-radius:18px; background:#1E1838; border:1px solid #3B2F6B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#C4B5FD"]]],"c":[{"t":"text","p":["Pagamento"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Pix ou cartão"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#D5D7DF"]]],"c":[{"t":"text","p":["Pix ou cartão de crédito. 60% para iniciar a produção e 40% com o pedido pronto, antes do envio."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["overflow-x:auto; border-radius:18px; border:1px solid #2A2A34; background:#14141A"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"table","a":[["style",["width:100%; min-width:560px; border-collapse:collapse"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"caption","a":[["style",["caption-side:bottom; text-align:left; padding:12px 18px; font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":["Prazo médio. O prazo exato depende da quantidade e da arte, e é confirmado no orçamento."]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"thead","a":[],"c":[{"t":"el","tag":"tr","a":[],"c":[{"t":"el","tag":"th","a":[["scope",["col"]],["style",["text-align:left; padding:14px 18px; font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#A6A9B6; border-bottom:1px solid #2A2A34"]]],"c":[{"t":"text","p":["Técnica"]}]},{"t":"el","tag":"th","a":[["scope",["col"]],["style",["text-align:left; padding:14px 18px; font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#A6A9B6; border-bottom:1px solid #2A2A34"]]],"c":[{"t":"text","p":["Quantidade mínima"]}]},{"t":"el","tag":"th","a":[["scope",["col"]],["style",["text-align:left; padding:14px 18px; font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#A6A9B6; border-bottom:1px solid #2A2A34"]]],"c":[{"t":"text","p":["Prazo médio"]}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"tbody","a":[],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"tr","a":[],"c":[{"t":"el","tag":"th","a":[["scope",["row"]],["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C; text-align:left; font-weight:700"]]],"c":[{"t":"text","p":["DTF"]},{"t":"el","tag":"span","a":[["style",["display:block; margin-top:4px; font-size:13px; font-weight:400; color:#A6A9B6"]]],"c":[{"t":"text","p":["Impressão colorida, com detalhes finos"]}]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["1 peça"]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["10 dias"]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"tr","a":[],"c":[{"t":"el","tag":"th","a":[["scope",["row"]],["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C; text-align:left; font-weight:700"]]],"c":[{"t":"text","p":["Silk (serigrafia)"]},{"t":"el","tag":"span","a":[["style",["display:block; margin-top:4px; font-size:13px; font-weight:400; color:#A6A9B6"]]],"c":[{"t":"text","p":["Tinta por telas, ótimo custo em lotes"]}]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["10 peças da mesma estampa"]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["10 dias"]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"tr","a":[],"c":[{"t":"el","tag":"th","a":[["scope",["row"]],["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C; text-align:left; font-weight:700"]]],"c":[{"t":"text","p":["Sublimação"]},{"t":"el","tag":"span","a":[["style",["display:block; margin-top:4px; font-size:13px; font-weight:400; color:#A6A9B6"]]],"c":[{"t":"text","p":["Arte na camisa inteira, cores sem limite"]}]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["10 peças da mesma estampa"]}]},{"t":"el","tag":"td","a":[["style",["padding:16px 18px; font-size:16px; border-bottom:1px solid #23232C"]]],"c":[{"t":"text","p":["10 dias"]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["producoes"]],["style",["background:#0B0B0E"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:64px 24px 64px; box-sizing:border-box; display:flex; flex-direction:column; gap:24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:18px 24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:680px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Feito pela Zawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Produções recentes"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Camisas que criamos para empresas, equipes, eventos e marcas. Toque na camisa para ampliar e ver os detalhes."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; align-items:center; gap:10px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-live",["polite"]],["style",["min-width:64px; text-align:right; font-size:15px; font-weight:600; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"prodCounter"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"prodPrev"}]],["aria-label",["Produções anteriores"]],["disabled",[{"h":"prodAtStart"}]],["style",["width:48px; height:48px; border-radius:999px; border:2px solid #3A3A47; background:#14141A; color:#F1F2F5; display:flex; align-items:center; justify-content:center; padding:0; ",{"h":"prodPrevStyle"}]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["15 18 9 12 15 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"prodNext"}]],["aria-label",["Próximas produções"]],["disabled",[{"h":"prodAtEnd"}]],["style",["width:48px; height:48px; border-radius:999px; border:2px solid #3A3A47; background:#14141A; color:#F1F2F5; display:flex; align-items:center; justify-content:center; padding:0; ",{"h":"prodNextStyle"}]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["9 18 15 12 9 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"prodCatOptions"}]],["as",["chip"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"chip.pick"}]],["aria-pressed",[{"h":"chip.selected"}]],["style",["min-height:44px; padding:0 20px; border-radius:999px; font-family:inherit; font-size:15px; font-weight:600; cursor:pointer; ",{"h":"chip.sel"}]]],"c":[{"t":"text","p":[{"h":"chip.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["id",["zj-prod-track"]],["class",["zj-track"]],["onScroll",[{"h":"prodScroll"}]],["aria-label",["Produções de clientes"]],["style",["display:flex; gap:18px; overflow-x:auto; scroll-snap-type:x mandatory; scroll-behavior:smooth; overscroll-behavior-x:contain; padding:2px 2px 8px; margin:0 -2px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"producoes"}]],["as",["pr"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"article","a":[["data-card",["1"]],["class",["zj-card"]],["style",["flex:0 0 clamp(240px, 24vw, 280px); min-width:0; scroll-snap-align:start; background:#14141A; border:1px solid #2A2A34; border-radius:18px; overflow:hidden; display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"pr.open"}]],["aria-label",["Ampliar a camisa ",{"h":"pr.cliente"}]],["style",["position:relative; display:block; width:100%; padding:0; border:0; background:",{"h":"pr.bg"},"; cursor:zoom-in; font-family:inherit; overflow:hidden"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["class",["zj-card-img"]],["src",[{"h":"pr.img"}]],["alt",[{"h":"pr.alt"}]],["loading",["lazy"]],["style",["width:100%; aspect-ratio:4 / 5; object-fit:",{"h":"pr.fit"},"; object-position:",{"h":"pr.pos"},"; display:block"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["position:absolute; right:12px; bottom:12px; display:flex; align-items:center; justify-content:center; width:42px; height:42px; border-radius:999px; background:rgba(11,11,14,0.8); border:1px solid #A78BFA; color:#F1F2F5"]]],"c":[{"t":"el","tag":"svg","a":[["width",["19"]],["height",["19"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"circle","a":[["cx",["11"]],["cy",["11"]],["r",["7"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["21"]],["y1",["21"]],["x2",["16.65"]],["y2",["16.65"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["11"]],["y1",["8"]],["x2",["11"]],["y2",["14"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["8"]],["y1",["11"]],["x2",["14"]],["y2",["11"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["padding:16px 18px 18px; display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#A78BFA"]]],"c":[{"t":"text","p":[{"h":"pr.catLabel"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:19px; font-weight:700; line-height:1.25"]]],"c":[{"t":"text","p":[{"h":"pr.cliente"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"noProducoes"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px; padding:32px; border-radius:20px; background:#14141A; border:1px dashed #3A3A47"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":["Novas produções em breve"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Enquanto isso, veja mais trabalhos no nosso Instagram."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; color:#A6A9B6"]]],"c":[{"t":"text","p":["Quer ver mais? Acompanhe no "]},{"t":"el","tag":"a","a":[["href",["https://www.instagram.com/estampariazawaj/"]]],"c":[{"t":"text","p":["Instagram @estampariazawaj"]}]},{"t":"text","p":["."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["depoimentos"]],["style",["background:#101015; border-top:1px solid #22222B; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:760px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; color:#A78BFA; font-weight:600; font-size:13px; letter-spacing:0.14em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Quem já vestiu Zawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["O que dizem os clientes"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:-14px 0 0; font-size:17px; line-height:1.55; color:#B9BCC8; max-width:760px"]]],"c":[{"t":"text","p":["Mensagens que recebemos no WhatsApp depois da entrega."]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["columns:3 280px; column-gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"depoimentos"}]],["as",["dp"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"figure","a":[["style",["break-inside:avoid; margin:0 0 16px; display:flex; flex-direction:column; overflow:hidden; border-radius:18px; background:#0B141A; border:1px solid #222D34; box-shadow:0 10px 28px rgba(0,0,0,0.35)"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; align-items:center; gap:10px; padding:10px 14px; background:#202C33"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["#AEBAC1"]],["stroke-width",["2.2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["15 18 9 12 15 6"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-hidden",["true"]],["style",["flex:0 0 38px; width:38px; height:38px; border-radius:999px; background:",{"h":"dp.cor"},"; color:#0B0B0E; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px"]]],"c":[{"t":"text","p":[{"h":"dp.inicial"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"figcaption","a":[["style",["display:flex; flex-direction:column; gap:1px; min-width:0; flex:1"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"strong","a":[["style",["font-size:15px; font-weight:600; color:#E9EDEF; white-space:nowrap; overflow:hidden; text-overflow:ellipsis"]]],"c":[{"t":"text","p":[{"h":"dp.nome"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:12px; color:#8696A0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis"]]],"c":[{"t":"text","p":[{"h":"dp.subLinha"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["#AEBAC1"]]],"c":[{"t":"el","tag":"circle","a":[["cx",["12"]],["cy",["5"]],["r",["1.8"]]],"c":[]},{"t":"el","tag":"circle","a":[["cx",["12"]],["cy",["12"]],["r",["1.8"]]],"c":[]},{"t":"el","tag":"circle","a":[["cx",["12"]],["cy",["19"]],["r",["1.8"]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"blockquote","a":[["style",["margin:0; padding:16px 12px 18px; display:flex; flex-direction:column; align-items:flex-start; gap:4px; background-color:#0B141A; background-image:radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1.5px); background-size:14px 14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"dp.msgs"}]],["as",["m"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; max-width:88%; padding:7px 10px 8px; box-sizing:border-box; border-radius:",{"h":"m.raio"},"; background:#202C33; color:#E9EDEF; font-size:15px; line-height:1.4; box-shadow:0 1px 1px rgba(0,0,0,0.3)"]]],"c":[{"t":"text","p":[{"h":"m.t"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["aria-hidden",["true"]],["style",["display:flex; align-items:center; gap:8px; padding:8px 10px; background:#0B141A"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["flex:1; padding:9px 14px; border-radius:999px; background:#202C33; color:#8696A0; font-size:14px"]]],"c":[{"t":"text","p":["Mensagem"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["flex:0 0 40px; width:40px; height:40px; border-radius:999px; background:#00A884; display:flex; align-items:center; justify-content:center"]]],"c":[{"t":"el","tag":"svg","a":[["width",["18"]],["height",["18"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["#FFFFFF"]],["stroke-width",["2.2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"rect","a":[["x",["9"]],["y",["2"]],["width",["6"]],["height",["12"]],["rx",["3"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M5 10v1a7 7 0 0 0 14 0v-1"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["12"]],["y1",["18"]],["x2",["12"]],["y2",["22"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["colecao"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:72px 24px 80px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:720px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Coleção Zawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Camisas prontas, criadas pela Zawaj. Escolha a linha, o tamanho, adicione ao carrinho e finalize o pedido pelo WhatsApp."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:grid; grid-template-columns:repeat(auto-fill, minmax(170px, 1fr)); gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"catTiles"}]],["as",["t"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"t.pick"}]],["aria-pressed",[{"h":"t.selected"}]],["style",["position:relative; min-height:128px; padding:18px; box-sizing:border-box; border-radius:18px; overflow:hidden; display:flex; flex-direction:column; justify-content:flex-end; align-items:flex-start; gap:4px; text-align:left; color:#F1F2F5; font-family:inherit; cursor:pointer; ",{"h":"t.style"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:28px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":[{"h":"t.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; font-weight:600; color:#D5D7DF"]]],"c":[{"t":"text","p":[{"h":"t.sub"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; align-items:center; gap:8px 16px; font-size:15px; color:#B9BCC8"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["aria-live",["polite"]]],"c":[{"t":"text","p":[{"h":"catShowing"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"catFiltered"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"pickAllCats"}]],["style",["min-height:40px; padding:0 16px; border-radius:999px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer"]]],"c":[{"t":"text","p":["Ver todas as linhas"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; align-items:flex-start; gap:24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:999 1 520px; min-width:0; display:flex; flex-direction:column; gap:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasProducts"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:20px; align-items:flex-start"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"produtos"}]],["as",["p"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"article","a":[["style",["flex:1 1 260px; min-width:0; max-width:360px; background:#14141A; border:1px solid #2A2A34; border-radius:20px; overflow:hidden; display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"p.img"}]],["alt",[{"h":"p.nome"}]],["style",["width:100%; aspect-ratio:4 / 5; display:block; ",{"h":"p.imgStyle"}]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.hasBack"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; gap:8px; padding:14px 22px 0"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"p.views"}]],["as",["v"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"v.pick"}]],["aria-pressed",[{"h":"v.selected"}]],["style",["min-height:40px; padding:0 18px; border-radius:999px; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; ",{"h":"v.sel"}]]],"c":[{"t":"text","p":[{"h":"v.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["padding:22px; display:flex; flex-direction:column; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#A78BFA"]]],"c":[{"t":"text","p":[{"h":"p.catLabel"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"p.nome"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"p.desc"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1"]]],"c":[{"t":"text","p":[{"h":"p.preco"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.promo"}]]],"c":[{"t":"el","tag":"span","a":[["style",["align-self:flex-start; padding:6px 12px; border-radius:999px; background:rgba(124,58,237,0.2); border:1px solid #7C3AED; color:#DDD6FE; font-size:13px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"p.promoTxt"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Tamanho"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"p.sizes"}]],["as",["z"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"z.pick"}]],["aria-pressed",[{"h":"z.selected"}]],["style",["min-height:44px; min-width:52px; padding:0 14px; border-radius:12px; font-family:inherit; font-size:15px; font-weight:700; cursor:pointer; ",{"h":"z.sel"}]]],"c":[{"t":"text","p":[{"h":"z.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"p.addToCart"}]],["disabled",[{"h":"p.notReady"}]],["style",["min-height:52px; padding:0 20px; border:0; border-radius:12px; font-family:inherit; font-weight:700; font-size:16px; cursor:pointer; color:#FFFFFF; ",{"h":"p.buyStyle"}]]],"c":[{"t":"text","p":[{"h":"p.buyLabel"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.inCart"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#carrinho"]],["onClick",[{"h":"goCart"}]],["style",["font-size:14px; font-weight:600; color:#C4B5FD"]]],"c":[{"t":"text","p":[{"h":"p.inCartText"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"noProducts"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:14px; align-items:flex-start; padding:32px; border-radius:20px; background:#14141A; border:1px dashed #3A3A47"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"emptyCatTitle"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.6; color:#B9BCC8; max-width:520px"]]],"c":[{"t":"text","p":["Estamos preparando novas estampas nesta categoria. Quer ser avisado quando chegarem? Chame a gente no WhatsApp."]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"avisoWaHref"}]],["style",["display:inline-flex; align-items:center; min-height:48px; padding:0 22px; box-sizing:border-box; border-radius:12px; background:#25D366; color:#06210F; font-weight:700; font-size:16px; text-decoration:none"]]],"c":[{"t":"text","p":["Quero ser avisado"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"aside","a":[["id",["carrinho"]],["aria-label",["Carrinho de compras"]],["style",["flex:1 1 320px; min-width:0; max-width:460px; background:#14141A; border:1px solid #2A2A34; border-radius:20px; padding:24px; box-sizing:border-box; display:flex; flex-direction:column; gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:28px; text-transform:uppercase"]]],"c":[{"t":"text","p":["Seu carrinho "]},{"t":"el","tag":"span","a":[["style",["color:#A78BFA"]]],"c":[{"t":"text","p":[{"h":"cartCountLabel"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"promoShow"}]]],"c":[{"t":"el","tag":"p","a":[["aria-live",["polite"]],["style",["margin:0; padding:12px 14px; border-radius:12px; font-size:14px; line-height:1.5; font-weight:600; ",{"h":"promoStyle"}]]],"c":[{"t":"text","p":[{"h":"promoMsg"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cartEmpty"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.55; color:#A6A9B6"]]],"c":[{"t":"text","p":["Seu carrinho está vazio. Escolha um tamanho e toque em \"Adicionar ao carrinho\"."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cartHasItems"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"cartRows"}]],["as",["it"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; padding:14px 0; border-top:1px solid #23232C"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:2px; min-width:0"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-weight:600; font-size:15px"]]],"c":[{"t":"text","p":[{"h":"it.nome"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"it.corTxt"},"Tamanho ",{"h":"it.size"}," · "]},{"t":"el","tag":"s","a":[],"c":[{"t":"text","p":[{"h":"it.de"}]}]},{"t":"text","p":[" ",{"h":"it.unit"}," cada"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-weight:700; font-size:15px; white-space:nowrap"]]],"c":[{"t":"text","p":[{"h":"it.lineTotal"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; align-items:center; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Diminuir quantidade"]],["onClick",[{"h":"it.minus"}]],["style",["width:44px; height:44px; border-radius:10px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-size:22px; font-family:inherit; cursor:pointer"]]],"c":[{"t":"text","p":["−"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["min-width:30px; text-align:center; font-weight:700; font-size:16px"]]],"c":[{"t":"text","p":[{"h":"it.qty"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Aumentar quantidade"]],["onClick",[{"h":"it.plus"}]],["style",["width:44px; height:44px; border-radius:10px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-size:22px; font-family:inherit; cursor:pointer"]]],"c":[{"t":"text","p":["+"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"it.remove"}]],["style",["margin-left:auto; min-height:44px; padding:0 8px; border:0; background:transparent; color:#C4B5FD; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer"]]],"c":[{"t":"text","p":["Remover"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; padding:16px; border-radius:16px; background:#101015; border:1px solid #2A2A34"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["cep-frete"]],["style",["font-size:15px; font-weight:700"]]],"c":[{"t":"text","p":["Calcular frete"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["cep-frete"]],["type",["text"]],["inputmode",["numeric"]],["autocomplete",["postal-code"]],["maxlength",["9"]],["placeholder",["Seu CEP (00000-000)"]],["value",[{"h":"cepInput"}]],["onInput",[{"h":"setCep"}]],["onKeyDown",[{"h":"cepKey"}]],["style",["flex:1; min-width:0; height:48px; box-sizing:border-box; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"calcFrete"}]],["style",["flex:0 0 auto; height:48px; padding:0 18px; border:0; border-radius:12px; background:#7C3AED; color:#FFFFFF; font-family:inherit; font-size:15px; font-weight:700; cursor:pointer"]]],"c":[{"t":"text","p":[{"h":"cepBtnLabel"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cepHasErr"}]]],"c":[{"t":"el","tag":"p","a":[["role",["alert"]],["style",["margin:0; font-size:14px; color:#FCA5A5"]]],"c":[{"t":"text","p":[{"h":"cepErr"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cepHasPlace"}]]],"c":[{"t":"el","tag":"p","a":[["aria-live",["polite"]],["style",["margin:0; font-size:14px; color:#D5D7DF"]]],"c":[{"t":"text","p":["Entrega para "]},{"t":"el","tag":"strong","a":[],"c":[{"t":"text","p":[{"h":"cepPlace"}]}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasFreteOpts"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["role",["radiogroup"]],["aria-label",["Opções de entrega"]],["style",["display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"freteOpts"}]],["as",["fo"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["role",["radio"]],["aria-checked",[{"h":"fo.selected"}]],["onClick",[{"h":"fo.pick"}]],["style",["display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:56px; padding:10px 14px; box-sizing:border-box; border-radius:12px; font-family:inherit; text-align:left; cursor:pointer; color:#F1F2F5; ",{"h":"fo.style"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["display:flex; flex-direction:column; gap:2px; min-width:0"]]],"c":[{"t":"el","tag":"span","a":[["style",["font-size:15px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"fo.label"}]}]},{"t":"el","tag":"span","a":[["style",["font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"fo.prazo"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["display:flex; flex-direction:column; align-items:flex-end; white-space:nowrap"]]],"c":[{"t":"el","tag":"span","a":[["style",["font-size:12px; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"fo.pre"}]}]},{"t":"el","tag":"span","a":[["style",["font-size:15px; font-weight:800"]]],"c":[{"t":"text","p":[{"h":"fo.valor"}]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:12px; line-height:1.5; color:#8F93A1"]]],"c":[{"t":"text","p":[{"h":"freteAviso"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:8px; padding-top:14px; border-top:1px solid #2A2A34"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; font-size:15px"]]],"c":[{"t":"el","tag":"span","a":[["style",["color:#B9BCC8"]]],"c":[{"t":"text","p":["Subtotal"]}]},{"t":"el","tag":"span","a":[["style",["font-weight:600"]]],"c":[{"t":"text","p":[{"h":"subtotalText"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cartHasFrete"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; font-size:15px"]]],"c":[{"t":"el","tag":"span","a":[["style",["color:#B9BCC8"]]],"c":[{"t":"text","p":["Frete (",{"h":"freteRegiaoLabel"},")"]}]},{"t":"el","tag":"span","a":[["style",["font-weight:600"]]],"c":[{"t":"text","p":[{"h":"freteText"}]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; font-size:19px; font-weight:800"]]],"c":[{"t":"el","tag":"span","a":[],"c":[{"t":"text","p":[{"h":"totalLabel"}]}]},{"t":"el","tag":"span","a":[],"c":[{"t":"text","p":[{"h":"totalText"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:13px; line-height:1.5; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"cartNote"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px; padding:16px; border-radius:16px; background:#101015; border:1px solid #2A2A34"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:15px; font-weight:700"]]],"c":[{"t":"text","p":["Seus dados para entrega"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; min-width:0; "]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-nome"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Nome completo"]}]},{"t":"el","tag":"input","a":[["id",["ck-nome"]],["type",["text"]],["placeholder",["Ex.: Maria da Silva"]],["value",[{"h":"ckNome"}]],["onInput",[{"h":"setCkNome"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-fone"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["WhatsApp"]}]},{"t":"el","tag":"input","a":[["id",["ck-fone"]],["type",["tel"]],["inputmode",["tel"]],["autocomplete",["tel"]],["placeholder",["(85) 90000-0000"]],["value",[{"h":"ckFone"}]],["onInput",[{"h":"setCkFone"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"ckSemCep"}]]],"c":[{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; color:#A6A9B6"]]],"c":[{"t":"text","p":["Calcule o frete com o seu CEP acima para preencher o endereço."]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cepHasPlace"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; min-width:0; "]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-rua"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Rua / avenida"]}]},{"t":"el","tag":"input","a":[["id",["ck-rua"]],["type",["text"]],["placeholder",[]],["value",[{"h":"ckRua"}]],["onInput",[{"h":"setCkRua"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; gap:10px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; min-width:0; flex:0 0 96px"]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-num"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Número"]}]},{"t":"el","tag":"input","a":[["id",["ck-num"]],["type",["text"]],["placeholder",[]],["value",[{"h":"ckNum"}]],["onInput",[{"h":"setCkNum"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; min-width:0; flex:1"]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-comp"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Complemento"]}]},{"t":"el","tag":"input","a":[["id",["ck-comp"]],["type",["text"]],["placeholder",["Apto, bloco… (opcional)"]],["value",[{"h":"ckComp"}]],["onInput",[{"h":"setCkComp"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; min-width:0; "]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-bairro"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Bairro"]}]},{"t":"el","tag":"input","a":[["id",["ck-bairro"]],["type",["text"]],["placeholder",[]],["value",[{"h":"ckBairro"}]],["onInput",[{"h":"setCkBairro"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"ckPrecisaCidade"}]]],"c":[{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px"]]],"c":[{"t":"el","tag":"label","a":[["for",["ck-cidade"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Cidade"]}]},{"t":"el","tag":"input","a":[["id",["ck-cidade"]],["type",["text"]],["value",[{"h":"ckCidade"}]],["onInput",[{"h":"setCkCidade"}]],["style",["height:48px; box-sizing:border-box; width:100%; padding:0 14px; font-size:16px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; color:#D5D7DF"]]],"c":[{"t":"text","p":[{"h":"cepPlace"}," · CEP ",{"h":"cepFmt"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"ckHasErr"}]]],"c":[{"t":"el","tag":"p","a":[["role",["alert"]],["style",["margin:0; font-size:14px; line-height:1.5; color:#FCA5A5"]]],"c":[{"t":"text","p":[{"h":"ckErr"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"pagar"}]],["style",["display:flex; align-items:center; justify-content:center; gap:10px; min-height:56px; padding:0 20px; border:0; border-radius:14px; background:#7C3AED; color:#FFFFFF; font-family:inherit; font-weight:800; font-size:17px; cursor:pointer"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"rect","a":[["x",["2"]],["y",["5"]],["width",["20"]],["height",["14"]],["rx",["2"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["2"]],["y1",["10"]],["x2",["22"]],["y2",["10"]]],"c":[]}]},{"t":"text","p":["\n",{"h":"pagarLabel"},"\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:13px; line-height:1.5; color:#A6A9B6"]]],"c":[{"t":"text","p":["Pagamento seguro pela InfinitePay, no cartão de crédito em até 12x ou no Pix. Depois de pagar, você envia o pedido e o comprovante para o nosso WhatsApp com um toque."]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"cartWaHref"}]],["style",["align-self:flex-start; font-size:14px; font-weight:600; color:#C4B5FD"]]],"c":[{"t":"text","p":["Prefere combinar pelo WhatsApp?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"clearCart"}]],["style",["align-self:flex-start; min-height:44px; padding:0 4px; border:0; background:transparent; color:#A6A9B6; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; text-decoration:underline"]]],"c":[{"t":"text","p":["Esvaziar carrinho"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["personalizados"]],["style",["background:#101015; border-top:1px solid #22222B; border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:72px 24px 80px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px; max-width:720px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 52px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Monte sua camisa"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:17px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":["Em 4 passos rápidos você monta o pedido e envia pelo WhatsApp. O valor é combinado com você, conforme a arte e a quantidade."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; align-items:flex-start; gap:24px"]]],"c":[{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:999 1 560px; min-width:0; background:#14141A; border:1px solid #2A2A34; border-radius:20px; padding:28px; box-sizing:border-box; display:flex; flex-direction:column; gap:24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:10px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#A6A9B6; font-weight:600"]]],"c":[{"t":"text","p":["Passo ",{"h":"stepNumber"}," de ",{"h":"stepTotal"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["height:6px; background:#2A2A34; border-radius:6px; overflow:hidden"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["height:100%; background:#A78BFA; border-radius:6px; width:",{"h":"progressPct"}]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:32px; line-height:1.05; text-transform:uppercase"]]],"c":[{"t":"text","p":[{"h":"stepTitle"}]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isModelo"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"modeloOptions"}]],["as",["m"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"m.pick"}]],["aria-pressed",[{"h":"m.selected"}]],["style",["flex:1 1 200px; max-width:320px; min-width:0; text-align:left; cursor:pointer; font-family:inherit; color:#F1F2F5; padding:0; border-radius:16px; overflow:hidden; display:flex; flex-direction:column; ",{"h":"m.sel"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"m.hasImg"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"m.img"}]],["alt",[]],["style",["width:100%; aspect-ratio:1 / 1; display:block; ",{"h":"m.imgStyle"}]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"m.showTee"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["aria-hidden",["true"]],["style",["width:100%; aspect-ratio:1 / 1; display:flex; align-items:center; justify-content:center; background:#101015"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["width",["96"]],["height",["96"]],["viewBox",["0 0 100 100"]],["fill",["none"]],["stroke",["#5A5A6B"]],["stroke-width",["2"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M30 12 L10 24 L18 40 L28 35 L28 88 L72 88 L72 35 L82 40 L90 24 L70 12 C66 20 34 20 30 12 Z"]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"m.showPolo"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["aria-hidden",["true"]],["style",["width:100%; aspect-ratio:1 / 1; display:flex; align-items:center; justify-content:center; background:#101015"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["width",["96"]],["height",["96"]],["viewBox",["0 0 100 100"]],["fill",["none"]],["stroke",["#5A5A6B"]],["stroke-width",["2"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M30 12 L10 24 L18 40 L28 35 L28 88 L72 88 L72 35 L82 40 L90 24 L70 12 C66 20 34 20 30 12 Z"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M40 14 L50 30 L60 14"]]],"c":[]},{"t":"el","tag":"path","a":[["d",["M50 30 L50 54"]]],"c":[]},{"t":"el","tag":"circle","a":[["cx",["50"]],["cy",["38"]],["r",["1.6"]],["fill",["#5A5A6B"]]],"c":[]},{"t":"el","tag":"circle","a":[["cx",["50"]],["cy",["46"]],["r",["1.6"]],["fill",["#5A5A6B"]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["padding:14px 14px 4px; font-weight:700; font-size:16px; line-height:1.3"]]],"c":[{"t":"text","p":[{"h":"m.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["padding:0 14px 16px; font-size:13px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"m.desc"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isEstampa"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showTipoChoice"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h4","a":[["style",["margin:0; font-size:16px; font-weight:700"]]],"c":[{"t":"text","p":["Camisa lisa ou estampada?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"tipoOptions"}]],["as",["opt"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"opt.pick"}]],["aria-pressed",[{"h":"opt.selected"}]],["style",["flex:1 1 240px; min-width:0; text-align:left; cursor:pointer; font-family:inherit; color:#F1F2F5; padding:18px; border-radius:14px; display:flex; flex-direction:column; gap:8px; ",{"h":"opt.sel"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-weight:700; font-size:17px"]]],"c":[{"t":"text","p":[{"h":"opt.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"opt.desc"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showSublimadaNote"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; padding:14px 16px; border-radius:12px; background:#1B1B23; color:#D5D7DF; font-size:15px; line-height:1.55"]]],"c":[{"t":"text","p":["Neste modelo a sublimação já está inclusa: a arte pode cobrir a camisa toda, com degradês e cores sem limite."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isEstampada"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showTecnica"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h4","a":[["style",["margin:0; font-size:16px; font-weight:700"]]],"c":[{"t":"text","p":["Técnica de estampa"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"tecnicaOptions"}]],["as",["opt"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"opt.pick"}]],["aria-pressed",[{"h":"opt.selected"}]],["style",["flex:1 1 240px; min-width:0; text-align:left; cursor:pointer; font-family:inherit; color:#F1F2F5; padding:18px; border-radius:14px; display:flex; flex-direction:column; gap:8px; ",{"h":"opt.sel"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-weight:700; font-size:17px"]]],"c":[{"t":"text","p":[{"h":"opt.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"opt.desc"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isSilk"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h4","a":[["style",["margin:0; font-size:16px; font-weight:700"]]],"c":[{"t":"text","p":["Quantas cores tem a arte?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"coresOptions"}]],["as",["chip"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"chip.pick"}]],["aria-pressed",[{"h":"chip.selected"}]],["style",["min-height:44px; min-width:56px; padding:0 18px; border-radius:999px; font-family:inherit; font-size:15px; font-weight:600; cursor:pointer; ",{"h":"chip.sel"}]]],"c":[{"t":"text","p":[{"h":"chip.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h4","a":[["style",["margin:0; font-size:16px; font-weight:700"]]],"c":[{"t":"text","p":["Onde vai a estampa? (pode marcar mais de um)"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"posOptions"}]],["as",["chip"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"chip.pick"}]],["aria-pressed",[{"h":"chip.selected"}]],["style",["min-height:44px; padding:0 20px; border-radius:999px; font-family:inherit; font-size:15px; font-weight:600; cursor:pointer; ",{"h":"chip.sel"}]]],"c":[{"t":"text","p":[{"h":"chip.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h4","a":[["style",["margin:0; font-size:16px; font-weight:700"]]],"c":[{"t":"text","p":["Sobre a arte"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"arteOptions"}]],["as",["opt"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"opt.pick"}]],["aria-pressed",[{"h":"opt.selected"}]],["style",["flex:1 1 240px; min-width:0; text-align:left; cursor:pointer; font-family:inherit; color:#F1F2F5; padding:18px; border-radius:14px; display:flex; flex-direction:column; gap:8px; ",{"h":"opt.sel"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-weight:700; font-size:17px"]]],"c":[{"t":"text","p":[{"h":"opt.label"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; line-height:1.5; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"opt.desc"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isQtd"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["qtd"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Quantidade de camisas"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; align-items:center; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Diminuir quantidade"]],["onClick",[{"h":"qtyMinus"}]],["style",["width:56px; height:56px; border-radius:12px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-size:26px; font-family:inherit; cursor:pointer"]]],"c":[{"t":"text","p":["−"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["qtd"]],["type",["number"]],["min",["1"]],["max",["5000"]],["inputmode",["numeric"]],["value",[{"h":"qtyInput"}]],["onInput",[{"h":"setQty"}]],["style",["width:120px; height:56px; box-sizing:border-box; text-align:center; font-size:24px; font-weight:700; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Aumentar quantidade"]],["onClick",[{"h":"qtyPlus"}]],["style",["width:56px; height:56px; border-radius:12px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-size:26px; font-family:inherit; cursor:pointer"]]],"c":[{"t":"text","p":["+"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Atalhos"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"qtyPresets"}]],["as",["chip"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"chip.pick"}]],["aria-pressed",[{"h":"chip.selected"}]],["style",["min-height:44px; padding:0 18px; border-radius:999px; font-family:inherit; font-size:15px; font-weight:600; cursor:pointer; ",{"h":"chip.sel"}]]],"c":[{"t":"text","p":[{"h":"chip.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; padding:14px 16px; border-radius:12px; background:#1B1B23; color:#D5D7DF; font-size:15px; line-height:1.5"]]],"c":[{"t":"text","p":[{"h":"tierText"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"isFinal"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"rows"}]],["as",["row"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:16px; padding:11px 0; border-top:1px solid #23232C; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"row.k"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#F1F2F5; font-weight:600; text-align:right"]]],"c":[{"t":"text","p":[{"h":"row.v"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasEstimate"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; padding:18px; border-radius:14px; background:#1E1838; border:1px solid #4C3A8C"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; color:#C4B5FD; font-weight:600; letter-spacing:0.08em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Estimativa"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:36px; line-height:1.05"]]],"c":[{"t":"text","p":[{"h":"estimate"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#D5D7DF"]]],"c":[{"t":"text","p":[{"h":"perPiece"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 240px; min-width:0; display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["cidade"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Cidade e estado de entrega (opcional)"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["cidade"]],["type",["text"]],["placeholder",["Ex.: Fortaleza, CE"]],["value",[{"h":"cidade"}]],["onInput",[{"h":"setCidade"}]],["style",["height:54px; box-sizing:border-box; width:100%; padding:0 16px; font-size:17px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["flex:1 1 240px; min-width:0; display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"label","a":[["for",["nome"]],["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Seu nome (opcional)"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"input","a":[["id",["nome"]],["type",["text"]],["placeholder",["Como podemos te chamar?"]],["value",[{"h":"nome"}]],["onInput",[{"h":"setNome"}]],["style",["height:54px; box-sizing:border-box; width:100%; padding:0 16px; font-size:17px; font-family:inherit; color:#F1F2F5; background:#0B0B0E; border:2px solid #3A3A47; border-radius:12px"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"orderWaLink"}]],["style",["display:flex; align-items:center; justify-content:center; gap:10px; min-height:60px; padding:0 24px; box-sizing:border-box; border-radius:14px; background:#25D366; color:#06210F; font-weight:800; font-size:18px; text-decoration:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["22"]],["height",["22"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]]],"c":[]}]},{"t":"text","p":["\nEnviar pedido pelo WhatsApp\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.6; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"footNote"}," Depois do envio, respondemos no WhatsApp, combinamos valor e prazo, você aprova a arte e produzimos."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; padding-top:8px; border-top:1px solid #2A2A34"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showBack"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"goBack"}]],["style",["min-height:48px; padding:0 22px; border-radius:12px; border:2px solid #3A3A47; background:transparent; color:#F1F2F5; font-family:inherit; font-size:16px; font-weight:600; cursor:pointer"]]],"c":[{"t":"text","p":["Voltar"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showNext"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"goNext"}]],["disabled",[{"h":"nextDisabled"}]],["style",["min-height:48px; padding:0 30px; border-radius:12px; border:0; background:#7C3AED; color:#FFFFFF; font-family:inherit; font-size:16px; font-weight:700; ",{"h":"nextStyle"}]]],"c":[{"t":"text","p":["Continuar"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"showAside"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"aside","a":[["aria-label",["Resumo do pedido"]],["style",["flex:1 1 300px; min-width:0; background:#14141A; border:1px solid #2A2A34; border-radius:20px; padding:26px; box-sizing:border-box; display:flex; flex-direction:column; gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:26px; text-transform:uppercase"]]],"c":[{"t":"text","p":["Seu pedido"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasEstimate"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; padding:18px; border-radius:14px; background:#1E1838; border:1px solid #4C3A8C"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; color:#C4B5FD; font-weight:600; letter-spacing:0.08em; text-transform:uppercase"]]],"c":[{"t":"text","p":["Estimativa"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1.05"]]],"c":[{"t":"text","p":[{"h":"estimate"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#D5D7DF"]]],"c":[{"t":"text","p":[{"h":"perPiece"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasTierHint"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.5; color:#D5D7DF"]]],"c":[{"t":"text","p":[{"h":"tierHint"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"noEstimate"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.55; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"emptyText"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"rows"}]],["as",["row"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:16px; padding:10px 0; border-top:1px solid #23232C; font-size:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"row.k"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#F1F2F5; font-weight:600; text-align:right"]]],"c":[{"t":"text","p":[{"h":"row.v"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"waLink"}]],["style",["color:#C4B5FD; font-size:14px; font-weight:600"]]],"c":[{"t":"text","p":["Prefere falar direto? Chame no WhatsApp"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["id",["duvidas"]],["style",["border-bottom:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:860px; margin:0 auto; padding:72px 24px; box-sizing:border-box; display:flex; flex-direction:column; gap:28px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:clamp(34px, 5vw, 48px); line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":["Dúvidas frequentes"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Qual é o pedido mínimo nos personalizados?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Depende da técnica: em DTF, a partir de 1 peça; em silk e sublimação, a partir de 10 peças da mesma estampa. Quanto maior a quantidade, menor o valor por peça."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Quais modelos de camisa posso personalizar?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Camisa tradicional, camisa oversize e camisa toda sublimada. A tradicional e a oversize podem ser lisas ou estampadas em silk ou DTF; a sublimada recebe arte na camisa inteira."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Preciso ter a arte pronta?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Não. Se você tem só a ideia ou a logo, nós criamos a arte e enviamos para aprovação antes de produzir. Para começar a criação, pedimos um sinal de R$ 50, que é descontado do valor do pedido. Se você já tem a arte pronta, não há sinal."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Vocês enviam para outros estados?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Sim, enviamos para todo o Brasil. O frete é calculado pelo CEP."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Qual é o prazo?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["O prazo médio é de 10 dias, em DTF, silk ou sublimação. O prazo exato depende da quantidade e da arte, e é confirmado no WhatsApp antes de fechar o pedido."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"details","a":[["style",["background:#14141A; border:1px solid #2A2A34; border-radius:14px; padding:18px 22px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"summary","a":[["style",["font-size:17px; font-weight:600"]]],"c":[{"t":"text","p":["Quais são as formas de pagamento?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:14px 0 0; font-size:15px; line-height:1.6; color:#B9BCC8"]]],"c":[{"t":"text","p":["Aceitamos Pix ou cartão de crédito. Nos pedidos personalizados, pedimos um sinal de 60% do valor para iniciar a produção, e os 40% restantes quando o pedido estiver pronto, antes do envio. Se você pagou o sinal da criação da arte, os R$ 50 já entram nesse valor."]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"section","a":[["style",["max-width:1200px; margin:0 auto; padding:80px 24px; box-sizing:border-box; display:flex; flex-direction:column; align-items:flex-start; gap:24px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:clamp(40px, 6vw, 72px); line-height:0.98; text-transform:uppercase; max-width:820px"]]],"c":[{"t":"text","p":["Sua ideia vira camiseta. Vamos começar?"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#personalizados"]],["onClick",[{"h":"goPers"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 28px; box-sizing:border-box; border-radius:12px; background:#7C3AED; color:#FFFFFF; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["Montar meu pedido"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#colecao"]],["onClick",[{"h":"goAut"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 28px; box-sizing:border-box; border-radius:12px; border:2px solid #A78BFA; color:#F1F2F5; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["Ver a coleção Zawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"waLink"}]],["style",["display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:0 28px; box-sizing:border-box; border-radius:12px; background:#25D366; color:#06210F; font-weight:700; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["Chamar no WhatsApp"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"footer","a":[["style",["border-top:1px solid #22222B"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:36px 24px; box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",["img/89d5d86df76da97d735ba2703e56fb09.png"]],["alt",["Zawaj"]],["style",["height:38px; width:auto; display:block"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px 24px; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["https://www.instagram.com/estampariazawaj/"]]],"c":[{"t":"text","p":["Instagram @estampariazawaj"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"waLink"}]]],"c":[{"t":"text","p":["WhatsApp"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":["Fortaleza, Ceará"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":["© 2026 Confecção Zawaj"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n\n"]},{"t":"text","p":["\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"payOpen"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["role",["dialog"]],["aria-modal",["true"]],["aria-label",["Seu pedido"]],["tabindex",["-1"]],["class",["zj-fade"]],["style",["position:fixed; inset:0; z-index:980; overflow-y:auto; background:rgba(6,6,9,0.92); color:#F1F2F5; font-family:'Inter',system-ui,sans-serif; display:flex; justify-content:center; padding:24px 16px; box-sizing:border-box"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["width:100%; max-width:520px; margin:auto 0; background:#14141A; border:1px solid #2A2A34; border-radius:22px; padding:28px 22px; box-sizing:border-box; display:flex; flex-direction:column; gap:16px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["width:64px; height:64px; border-radius:999px; display:flex; align-items:center; justify-content:center; ",{"h":"payIconStyle"}]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["32"]],["height",["32"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.6"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["20 6 9 17 4 12"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:36px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":[{"h":"payTitle"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:16px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"payText"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:6px; padding:14px 16px; border-radius:14px; background:#0B0B0E; border:1px solid #23232C; font-size:15px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:12px"]]],"c":[{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":["Pedido"]}]},{"t":"el","tag":"strong","a":[],"c":[{"t":"text","p":[{"h":"payNsu"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"payHasValor"}]]],"c":[{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:12px"]]],"c":[{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":["Valor"]}]},{"t":"el","tag":"strong","a":[],"c":[{"t":"text","p":[{"h":"payValor"}]}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"payHasMetodo"}]]],"c":[{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:12px"]]],"c":[{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":["Pagamento"]}]},{"t":"el","tag":"strong","a":[],"c":[{"t":"text","p":[{"h":"payMetodo"}]}]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"payWaHref"}]],["target",["_blank"]],["rel",["noopener"]],["style",["display:flex; align-items:center; justify-content:center; gap:10px; min-height:58px; padding:0 20px; box-sizing:border-box; border-radius:14px; background:#25D366; color:#06210F; font-weight:800; font-size:17px; text-decoration:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"path","a":[["d",["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"]]],"c":[]}]},{"t":"text","p":["\n",{"h":"payWaLabel"},"\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"payCanRetry"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"payRetry"}]],["style",["min-height:48px; padding:0 18px; border-radius:12px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-family:inherit; font-size:15px; font-weight:700; cursor:pointer"]]],"c":[{"t":"text","p":["Verificar o pagamento de novo"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"payHasReceipt"}]]],"c":[{"t":"el","tag":"a","a":[["href",[{"h":"payReceipt"}]],["target",["_blank"]],["rel",["noopener"]],["style",["font-size:14px; font-weight:600; color:#C4B5FD"]]],"c":[{"t":"text","p":["Ver comprovante da InfinitePay"]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"payClose"}]],["style",["align-self:flex-start; min-height:44px; padding:0 4px; border:0; background:transparent; color:#A6A9B6; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; text-decoration:underline"]]],"c":[{"t":"text","p":["Voltar para o site"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"catOpen"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["role",["dialog"]],["aria-modal",["true"]],["aria-label",[{"h":"catTitle"}]],["tabindex",["-1"]],["onKeyDown",[{"h":"catKey"}]],["class",["zj-fade"]],["style",["position:fixed; inset:0; z-index:950; overflow-y:auto; background:#0B0B0E; color:#F1F2F5; font-family:'Inter',system-ui,sans-serif"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["position:sticky; top:0; z-index:2; background:rgba(11,11,14,0.94); border-bottom:1px solid #22222B; backdrop-filter:blur(8px)"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:10px 16px; box-sizing:border-box; display:flex; align-items:center; gap:12px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"closeCat"}]],["aria-label",["Voltar para o site"]],["style",["display:inline-flex; align-items:center; gap:6px; min-height:44px; padding:0 14px 0 8px; border-radius:12px; border:2px solid #3A3A47; background:#17171E; color:#F1F2F5; font-family:inherit; font-size:15px; font-weight:600; cursor:pointer"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["15 18 9 12 15 6"]]],"c":[]}]},{"t":"text","p":["Voltar"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; min-width:0; flex:1"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:26px; line-height:1; text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis"]]],"c":[{"t":"text","p":[{"h":"catTitle"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"catCountText"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"cartHasItems"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#carrinho"]],["onClick",[{"h":"goCartFromCat"}]],["style",["display:inline-flex; align-items:center; gap:6px; min-height:44px; padding:0 14px; box-sizing:border-box; border:2px solid #A78BFA; border-radius:12px; color:#F1F2F5; text-decoration:none; font-weight:700; font-size:14px; white-space:nowrap"]]],"c":[{"t":"text","p":["Carrinho ",{"h":"cartCountLabel"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-track"]],["style",["max-width:1200px; margin:0 auto; padding:0 16px 12px; box-sizing:border-box; display:flex; gap:8px; overflow-x:auto"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"catOptions"}]],["as",["co"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"co.pick"}]],["aria-pressed",[{"h":"co.selected"}]],["style",["flex:0 0 auto; min-height:38px; padding:0 14px; border-radius:999px; font-family:inherit; font-size:14px; font-weight:600; white-space:nowrap; cursor:pointer; ",{"h":"co.sel"}]]],"c":[{"t":"text","p":[{"h":"co.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["max-width:1200px; margin:0 auto; padding:20px 16px 110px; box-sizing:border-box; display:flex; flex-direction:column; gap:20px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"catArte"}]]],"c":[{"t":"el","tag":"img","a":[["src",["img/0fc6d7349af21b31f2f4178a470d5834.webp"]],["alt",["Zawaj Fitness, lançamento exclusivo: 3 camisas por R$ 99,00. Um homem de camiseta azul-marinho e uma mulher de camiseta verde, as duas com o logo Z no peito."]],["style",["display:block; width:100%; max-width:460px; height:auto; aspect-ratio:1086 / 1448; margin:0 auto; border-radius:18px"]]],"c":[]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"catPromo"}]]],"c":[{"t":"el","tag":"p","a":[["aria-live",["polite"]],["style",["margin:0; padding:12px 14px; border-radius:12px; font-size:15px; line-height:1.5; font-weight:600; ",{"h":"promoStyle"}]]],"c":[{"t":"text","p":[{"h":"promoMsg"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"hasProducts"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:20px; align-items:flex-start"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"produtos"}]],["as",["p"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"article","a":[["style",["flex:1 1 260px; min-width:0; max-width:380px; background:#14141A; border:1px solid #2A2A34; border-radius:20px; overflow:hidden; display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"p.img"}]],["alt",[{"h":"p.nome"}]],["style",["width:100%; aspect-ratio:4 / 5; display:block; ",{"h":"p.imgStyle"}]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.hasBack"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; gap:8px; padding:14px 22px 0"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"p.views"}]],["as",["v"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"v.pick"}]],["aria-pressed",[{"h":"v.selected"}]],["style",["min-height:40px; padding:0 18px; border-radius:999px; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; ",{"h":"v.sel"}]]],"c":[{"t":"text","p":[{"h":"v.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["padding:22px; display:flex; flex-direction:column; gap:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#A78BFA"]]],"c":[{"t":"text","p":[{"h":"p.catLabel"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"p.nome"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:14px; line-height:1.55; color:#B9BCC8"]]],"c":[{"t":"text","p":[{"h":"p.desc"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:34px; line-height:1"]]],"c":[{"t":"text","p":[{"h":"p.preco"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.promo"}]]],"c":[{"t":"el","tag":"span","a":[["style",["align-self:flex-start; padding:6px 12px; border-radius:999px; background:rgba(124,58,237,0.2); border:1px solid #7C3AED; color:#DDD6FE; font-size:13px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"p.promoTxt"}]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["font-size:14px; color:#B9BCC8; font-weight:500"]]],"c":[{"t":"text","p":["Tamanho"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:8px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"p.sizes"}]],["as",["z"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"z.pick"}]],["aria-pressed",[{"h":"z.selected"}]],["style",["min-height:44px; min-width:52px; padding:0 14px; border-radius:12px; font-family:inherit; font-size:15px; font-weight:700; cursor:pointer; ",{"h":"z.sel"}]]],"c":[{"t":"text","p":[{"h":"z.label"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"p.addToCart"}]],["disabled",[{"h":"p.notReady"}]],["style",["min-height:52px; padding:0 20px; border:0; border-radius:12px; font-family:inherit; font-weight:700; font-size:16px; cursor:pointer; color:#FFFFFF; ",{"h":"p.buyStyle"}]]],"c":[{"t":"text","p":[{"h":"p.buyLabel"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"p.inCart"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",["#carrinho"]],["onClick",[{"h":"goCartFromCat"}]],["style",["font-size:14px; font-weight:600; color:#C4B5FD"]]],"c":[{"t":"text","p":[{"h":"p.inCartText"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"noProducts"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-direction:column; gap:14px; align-items:flex-start; padding:32px; border-radius:20px; background:#14141A; border:1px dashed #3A3A47"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"h3","a":[["style",["margin:0; font-size:20px; font-weight:700"]]],"c":[{"t":"text","p":[{"h":"emptyCatTitle"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.6; color:#B9BCC8; max-width:520px"]]],"c":[{"t":"text","p":["Estamos preparando novas estampas nesta categoria. Quer ser avisado quando chegarem? Chame a gente no WhatsApp."]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"avisoWaHref"}]],["style",["display:inline-flex; align-items:center; min-height:48px; padding:0 22px; box-sizing:border-box; border-radius:12px; background:#25D366; color:#06210F; font-weight:700; font-size:16px; text-decoration:none"]]],"c":[{"t":"text","p":["Quero ser avisado"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"viewerOpen"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["role",["dialog"]],["aria-modal",["true"]],["aria-label",["Camisa ",{"h":"viewerTitle"}," ampliada"]],["onKeyDown",[{"h":"viewerKey"}]],["class",["zj-fade"]],["style",["position:fixed; inset:0; z-index:1000; overflow-y:auto; background:radial-gradient(circle at 38% 42%, #55556A 0%, #23232D 42%, #08080B 100%)"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Fechar"]],["tabindex",["-1"]],["onClick",[{"h":"close3d"}]],["style",["position:fixed; inset:0; width:100%; height:100%; padding:0; border:0; background:transparent; cursor:zoom-out"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["aria-label",["Fechar visualização"]],["onClick",[{"h":"close3d"}]],["style",["position:fixed; top:18px; right:18px; z-index:4; width:48px; height:48px; border-radius:999px; border:2px solid #3A3A47; background:#14141A; color:#F1F2F5; cursor:pointer; display:flex; align-items:center; justify-content:center"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.2"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"line","a":[["x1",["18"]],["y1",["6"]],["x2",["6"]],["y2",["18"]]],"c":[]},{"t":"el","tag":"line","a":[["x1",["6"]],["y1",["6"]],["x2",["18"]],["y2",["18"]]],"c":[]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"viewerMulti"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"viewerPrev"}]],["aria-label",["Anterior"]],["style",["position:absolute; top:50%; z-index:3; width:54px; height:54px; margin-top:-27px; border-radius:999px; border:2px solid #3A3A47; background:rgba(20,20,26,0.9); color:#F1F2F5; cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0; position:fixed; left:16px"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["15 18 9 12 15 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"button","a":[["type",["button"]],["onClick",[{"h":"viewerNext"}]],["aria-label",["Próxima"]],["style",["position:absolute; top:50%; z-index:3; width:54px; height:54px; margin-top:-27px; border-radius:999px; border:2px solid #3A3A47; background:rgba(20,20,26,0.9); color:#F1F2F5; cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0; position:fixed; right:16px"]]],"c":[{"t":"el","tag":"svg","a":[["aria-hidden",["true"]],["width",["20"]],["height",["20"]],["viewBox",["0 0 24 24"]],["fill",["none"]],["stroke",["currentColor"]],["stroke-width",["2.4"]],["stroke-linecap",["round"]],["stroke-linejoin",["round"]]],"c":[{"t":"el","tag":"polyline","a":[["points",["9 18 15 12 9 6"]]],"c":[]}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-vwrap"]],["style",["position:relative; z-index:1; min-height:100%; max-width:1100px; margin:0 auto; padding:72px 84px 40px; box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:28px 48px; pointer-events:none"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",[{"h":"viewerAnim"}]],["style",["flex:1 1 380px; min-width:0; display:flex; align-items:center; justify-content:center; gap:12px; pointer-events:auto"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["onPointerDown",[{"h":"stageDown"}]],["onPointerMove",[{"h":"tilt"}]],["onPointerLeave",[{"h":"stageLeave"}]],["onPointerUp",[{"h":"stageUp"}]],["onPointerCancel",[{"h":"stageLeave"}]],["style",["position:relative; perspective:1100px; touch-action:pan-y; cursor:",{"h":"stageCursor"},"; display:flex; flex-direction:column; align-items:center"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-pop"]],["style",["display:flex; flex-direction:column; align-items:center"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",["zj-float"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["data-tilt",["1"]],["style",["transform-style:preserve-3d; transition:transform 0.2s ease-out; transform:rotateX(0deg) rotateY(0deg)"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["position:relative; width:min(62vw, 56vh, 500px); aspect-ratio:4 / 5; transform-style:preserve-3d; transition:transform 0.8s cubic-bezier(0.2,0.7,0.2,1); transform:",{"h":"flipTransform"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"viewerFront"}]],["alt",[{"h":"viewerAltFront"}]],["draggable",["false"]],["style",["position:absolute; inset:0; width:100%; height:100%; object-fit:contain; backface-visibility:hidden; -webkit-backface-visibility:hidden; transform:translateZ(40px); filter:drop-shadow(0 28px 36px rgba(0,0,0,0.55)) drop-shadow(0 0 1px rgba(255,255,255,0.35)); user-select:none"]]],"c":[]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"viewerHasBack"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"img","a":[["src",[{"h":"viewerBack"}]],["alt",[{"h":"viewerAltBack"}]],["draggable",["false"]],["style",["position:absolute; inset:0; width:100%; height:100%; object-fit:contain; backface-visibility:hidden; -webkit-backface-visibility:hidden; transform:rotateY(180deg) translateZ(40px); filter:drop-shadow(0 28px 36px rgba(0,0,0,0.55)) drop-shadow(0 0 1px rgba(255,255,255,0.35)); user-select:none"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["aria-hidden",["true"]],["class",["zj-shadow"]],["style",["width:min(46vw, 34vh, 320px); height:34px; margin-top:4px; border-radius:50%; background:radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)"]]],"c":[]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["class",[{"h":"viewerAnim"}]],["style",["flex:0 1 360px; min-width:0; display:flex; flex-direction:column; gap:14px; padding:26px; box-sizing:border-box; border-radius:20px; background:rgba(16,16,21,0.92); border:1px solid #2A2A34; pointer-events:auto"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:12px; font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#A78BFA"]]],"c":[{"t":"text","p":[{"h":"viewerCat"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"span","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"viewerCount"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"h2","a":[["style",["margin:0; font-family:'Barlow Condensed',sans-serif; font-weight:800; font-size:38px; line-height:1; text-transform:uppercase"]]],"c":[{"t":"text","p":[{"h":"viewerTitle"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:15px; line-height:1.6; color:#C9CBD4"]]],"c":[{"t":"text","p":[{"h":"viewerDesc"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"sc-if","a":[["value",[{"h":"viewerHasDetails"}]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"dl","a":[["style",["margin:0; display:flex; flex-direction:column"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"sc-for","a":[["list",[{"h":"viewerDetails"}]],["as",["d"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; justify-content:space-between; gap:16px; padding:10px 0; border-top:1px solid #2A2A34; font-size:14px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"dt","a":[["style",["color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"d.k"}]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"dd","a":[["style",["margin:0; color:#F1F2F5; font-weight:600; text-align:right"]]],"c":[{"t":"text","p":[{"h":"d.v"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"div","a":[["style",["display:flex; flex-wrap:wrap; gap:10px; margin-top:4px"]]],"c":[{"t":"text","p":["\n"]},{"t":"el","tag":"a","a":[["href",[{"h":"viewerWaHref"}]],["style",["min-height:50px; padding:0 20px; box-sizing:border-box; border-radius:12px; font-family:inherit; font-size:15px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; text-decoration:none; flex:2 1 180px; border:0; background:#25D366; color:#06210F"]]],"c":[{"t":"text","p":["Quero uma parecida"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]},{"t":"el","tag":"p","a":[["style",["margin:0; font-size:13px; color:#A6A9B6"]]],"c":[{"t":"text","p":[{"h":"viewerHint"}]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n"]}]},{"t":"text","p":["\n\n"]}]},{"t":"text","p":["\n"]}]};
var PROPS = {"whatsapp":"5585984814855","priceMode":"faixa","mostrarPrecos":false,"mostrarFrete":false};
var scheduled = false, comp = null, H = [];
function schedule() { if (scheduled) return; scheduled = true; Promise.resolve().then(function () { scheduled = false; render(); }); }
class DCLogic { constructor() { this.state = {}; this.props = {}; } setState(o) { Object.assign(this.state, o || {}); schedule(); } }
class Component extends DCLogic {
  S() {
    return Object.assign({
      slide: 0, heroStopped: false, qNome: '', qData: '', qQtd: '',
      prodIdx: 0, prodAtStart: true, prodAtEnd: false, vSeq: 0, vAnim: '',
      step: 0, modelo: '', tipo: '', qtyInput: '20', tecnica: '', cores: 2,
      pos: { frente: true, costas: false, manga: false },
      arte: '', cidade: '', nome: '',
      cat: 'todas', sizes: {}, backs: {}, cart: [], regiao: '', cepInput: '', cepInfo: null, cepErr: '', cepLoading: false, freteOpt: '', ckNome: '', ckFone: '', ckRua: '', ckNum: '', ckComp: '', ckBairro: '', ckCidade: '', ckErr: '', ckLoading: false, pay: null,
      prodCat: 'todas', prodViews: {}, viewer3d: '', spin: 0
    }, this.state || {});
  }

  componentWillUnmount() {
    if (this._heroTimer) { clearInterval(this._heroTimer); this._heroTimer = null; }
  }

  /* atualiza o contador e as setas do carrossel de produções */
  prodSync(t) {
    try {
      const cards = t.querySelectorAll('[data-card]');
      const n = cards.length;
      if (!n) return;
      const stepW = n > 1 ? (cards[1].offsetLeft - cards[0].offsetLeft) : cards[0].offsetWidth;
      const atStart = t.scrollLeft <= 4;
      const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
      const idx = atEnd ? n - 1 : Math.max(0, Math.min(n - 1, Math.round(t.scrollLeft / Math.max(1, stepW))));
      const c = this.S();
      if (c.prodIdx !== idx || c.prodAtStart !== atStart || c.prodAtEnd !== atEnd) {
        this.setState({ prodIdx: idx, prodAtStart: atStart, prodAtEnd: atEnd });
      }
    } catch (e) { /* nada */ }
  }

  renderVals() {
    const s = this.S();
    const P = this.props || {};
    const set = (o) => this.setState(o);

    const money = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const money0 = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
    const r5 = (n) => Math.round(n / 5) * 5;

    const priceMode = P.priceMode === 'exato' ? 'exato' : 'faixa';
    const mostrarPrecos = P.mostrarPrecos === true || P.mostrarPrecos === 'true';
    const mostrarFrete = P.mostrarFrete === true || P.mostrarFrete === 'true';
    const wa = String(P.whatsapp || '5585984814855').replace(/[\s()+-]/g, '');
    const waUrl = (text) => 'https://wa.me/' + wa + '?text=' + encodeURIComponent(text);

    /* ---------- estilos de seleção ---------- */
    const selCard = (on) => (on ? 'border:2px solid #A78BFA; background:#1E1838;' : 'border:2px solid #2A2A34; background:#17171E;');
    const selChip = (on) => (on ? 'border:2px solid #A78BFA; background:#2B2150; color:#FFFFFF;' : 'border:2px solid #2A2A34; background:#17171E; color:#D5D7DF;');
    const mkOpts = (list, current, onPick) => list.map((o) => Object.assign({}, o, {
      selected: current === o.id,
      sel: selCard(current === o.id),
      pick: () => onPick(o.id)
    }));

    /* ================= PERSONALIZADOS ================= */

    /* ---------- VALORES DE EXEMPLO (trocar pelos preços reais; ficam ocultos até ligar "mostrarPrecos") ---------- */
    const PRECOS = {
      lisa:      { tradicional: [28, 24, 22], oversize: [40, 35, 32] },
      estampada: { tradicional: [55, 40, 36], oversize: [70, 55, 50], sublimada: [60, 48, 44] }
    };
    const EXTRA_POSICAO = 6;   /* por posição extra, por peça */
    const EXTRA_COR = 2.5;     /* por cor acima de 2 no silk, por peça */
    const TAXA_ARTE = 0;       /* criação de arte: sinal de R$ 50 descontado do pedido, então não soma ao total */
    /* faixas: 1 a 14, 15 a 49, 50 ou mais */
    const tierOf = (q) => (q >= 50 ? 2 : (q >= 15 ? 1 : 0));

    const MODELOS = [
      { id: 'tradicional', price: 'tradicional', label: 'Camisa tradicional', desc: 'Algodão fio 30 penteado premium, corte clássico e toque macio. Para eventos, empresas, uniformes e brindes.', allowLisa: true, tecnicas: ['silk', 'dtf'], img: 'img/ab73861a55b85366c6d931a12b41bd31.webp', png: true, polo: false },
      { id: 'oversize', price: 'oversize', label: 'Camisa oversize', desc: 'Modelagem ampla e atual, em algodão fio 30 penteado premium. Para marcas próprias, coleções e streetwear.', allowLisa: true, tecnicas: ['silk', 'dtf'], img: 'img/accf873b50511999d39669d0f9e1d4db.webp', png: true, polo: false },
      { id: 'sublimada', price: 'sublimada', label: 'Camisa toda sublimada', desc: 'Arte na camisa inteira, com degradês e cores sem limite. Para equipes, Jiu-Jitsu, eventos e uniformes esportivos.', allowLisa: false, tecnicas: ['sublimacao'], img: 'img/f616c3ed1e72d0dc8bebbab8829a1acc.webp', png: true, polo: false }
    ];
    const TECNICAS = {
      silk: { label: 'Silk (serigrafia)', desc: 'Tinta por telas, uma cor por vez. Ótimo custo em lotes e artes com poucas cores. Mínimo de 10 peças da mesma estampa.' },
      dtf: { label: 'DTF', desc: 'Impressão colorida com detalhes finos. A partir de 1 peça, boa para artes com muitas cores.' },
      sublimacao: { label: 'Sublimação', desc: 'A tinta entra no tecido, sem relevo. Para arte total e degradês. Mínimo de 10 peças da mesma estampa.' }
    };
    const ARTE = { tenho: 'Já tenho a arte', criar: 'Preciso de criação de arte' };

    const modelo = MODELOS.filter((m) => m.id === s.modelo)[0] || null;
    const qty = Math.min(5000, Math.max(0, parseInt(s.qtyInput, 10) || 0));
    const estampada = !!modelo && s.tipo === 'estampada';
    const posKeys = ['frente', 'costas', 'manga'].filter((k) => s.pos[k]);
    const nPos = Math.max(1, posKeys.length);
    const extras = estampada
      ? (nPos - 1) * EXTRA_POSICAO + (s.tecnica === 'silk' ? Math.max(0, s.cores - 2) * EXTRA_COR : 0)
      : 0;
    const taxaArte = estampada && s.arte === 'criar' ? TAXA_ARTE : 0;
    const table = (modelo && s.tipo && PRECOS[s.tipo]) ? PRECOS[s.tipo][modelo.price] : null;
    const hasEstimateRaw = !!(table && qty > 0);
    const baseAt = (q) => table[tierOf(q)];

    let unit = 0, total = 0, estimate = '', perPiece = '', tierHint = '';
    if (hasEstimateRaw) {
      unit = baseAt(qty) + extras;
      total = unit * qty + taxaArte;
      if (priceMode === 'exato') {
        estimate = money(total);
        perPiece = money(unit) + ' por peça' + (taxaArte ? ' (mais a criação de arte)' : '');
      } else {
        estimate = money0(r5(total * 0.93)) + ' a ' + money0(r5(total * 1.07));
        perPiece = 'de ' + money0(Math.round(unit * 0.93)) + ' a ' + money0(Math.round(unit * 1.07)) + ' por peça' + (taxaArte ? ' (mais a criação de arte)' : '');
      }
      if (qty < 50) {
        const nm = qty < 15 ? 15 : 50;
        const nu = baseAt(nm) + extras;
        if (nu < unit) {
          tierHint = 'Com ' + nm + ' peças, o valor por peça cai para cerca de ' + money0(nu) + '.';
        }
      }
    }
    const hasEstimate = hasEstimateRaw && mostrarPrecos;

    /* ---------- passos ---------- */
    /* pedido mínimo por técnica: DTF 1 peça; silk e sublimação 10 peças da mesma estampa */
    const minQty = (estampada && (s.tecnica === 'silk' || s.tecnica === 'sublimacao')) ? 10 : 1;
    const stepList = ['modelo', 'estampa', 'qtd', 'final'];
    const idx = Math.min(s.step, stepList.length - 1);
    const cur = stepList[idx];
    const last = stepList.length - 1;
    const TITLES = {
      modelo: 'Escolha o modelo', estampa: 'Como será a sua camisa?',
      qtd: 'Quantas camisas?', final: 'Confira e envie'
    };
    let ok = false;
    if (cur === 'modelo') ok = !!modelo;
    else if (cur === 'estampa') ok = !!s.tipo && (s.tipo === 'lisa' || (!!s.tecnica && posKeys.length > 0 && !!s.arte));
    else if (cur === 'qtd') ok = qty >= minQty;
    else ok = true;

    const modeloOptions = MODELOS.map((m) => ({
      id: m.id,
      label: m.label,
      desc: m.desc,
      img: m.img,
      imgStyle: m.png ? 'object-fit:contain; padding:8px; box-sizing:border-box; background:radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%);' : 'object-fit:cover; object-position:center 25%;',
      hasImg: !!m.img,
      showTee: !m.img && !m.polo,
      showPolo: !m.img && !!m.polo,
      selected: s.modelo === m.id,
      sel: selCard(s.modelo === m.id),
      pick: () => {
        const c = this.S();
        set({
          modelo: m.id,
          tipo: m.allowLisa ? c.tipo : 'estampada',
          tecnica: m.tecnicas.indexOf(c.tecnica) >= 0 ? c.tecnica : (m.tecnicas.length === 1 ? m.tecnicas[0] : '')
        });
      }
    }));
    const tipoOptions = mkOpts([
      { id: 'lisa', label: 'Camisa lisa', desc: 'Sem estampa. Você escolhe a cor e a quantidade.' },
      { id: 'estampada', label: 'Camisa estampada', desc: 'Com a sua arte ou logo. Você escolhe a técnica e as posições.' }
    ], s.tipo, (id) => set({ tipo: id }));
    const tecnicaOptions = mkOpts(
      (modelo ? modelo.tecnicas : []).map((id) => ({ id: id, label: TECNICAS[id].label, desc: TECNICAS[id].desc })),
      s.tecnica, (id) => set({ tecnica: id })
    );
    const arteOptions = mkOpts([
      { id: 'tenho', label: 'Já tenho a arte', desc: 'Envio o arquivo ou a logo pelo WhatsApp.' },
      { id: 'criar', label: 'Preciso de criação de arte', desc: 'Criamos a arte e enviamos para aprovação. Para começar, pedimos um sinal de R$ 50, descontado do pedido.' }
    ], s.arte, (id) => set({ arte: id }));

    const qtyPresets = [1, 6, 12, 20, 30, 50, 100].map((n) => ({
      label: String(n),
      selected: qty === n,
      sel: selChip(qty === n),
      pick: () => set({ qtyInput: String(n) })
    }));
    const coresOptions = [1, 2, 3, 4, 5].map((n) => ({
      label: n === 5 ? '5 ou mais' : String(n),
      selected: s.cores === n,
      sel: selChip(s.cores === n),
      pick: () => set({ cores: n })
    }));
    const posOptions = [
      { id: 'frente', label: 'Frente' }, { id: 'costas', label: 'Costas' }, { id: 'manga', label: 'Manga' }
    ].map((o) => ({
      label: o.label,
      selected: !!s.pos[o.id],
      sel: selChip(!!s.pos[o.id]),
      pick: () => set({ pos: Object.assign({}, this.S().pos, { [o.id]: !this.S().pos[o.id] }) })
    }));

    const tierNames = ['1 a 14 peças', '15 a 49 peças', '50 peças ou mais'];
    const tierText = (qty > 0 && qty < minQty)
      ? 'Em ' + (s.tecnica === 'silk' ? 'silk' : 'sublimação') + ', o pedido mínimo é de 10 peças da mesma estampa.' + (modelo && modelo.tecnicas.indexOf('dtf') >= 0 ? ' Para menos peças, escolha DTF.' : '')
      : qty > 0
      ? 'Faixa de preço: ' + tierNames[tierOf(qty)] + '. Quanto maior o lote, menor o valor por peça.'
      : 'Digite quantas camisas você quer.';

    /* ---------- resumo e mensagem do pedido ---------- */
    const coresLabel = s.cores === 5 ? '5 ou mais cores' : (s.cores === 1 ? '1 cor' : s.cores + ' cores');
    const rows = [];
    if (modelo) rows.push({ k: 'Modelo', v: modelo.label });
    if (modelo && s.tipo) rows.push({ k: 'Personalização', v: s.tipo === 'lisa' ? 'Camisa lisa' : 'Camisa estampada' });
    if (estampada && s.tecnica) rows.push({ k: 'Técnica', v: TECNICAS[s.tecnica].label + (s.tecnica === 'silk' ? ' · ' + coresLabel : '') });
    if (estampada && posKeys.length) rows.push({ k: 'Posições', v: posKeys.join(', ') });
    if (estampada && s.arte) rows.push({ k: 'Arte', v: ARTE[s.arte] });
    if (qty > 0) rows.push({ k: 'Quantidade', v: qty + (qty === 1 ? ' peça' : ' peças') });
    if (String(s.cidade).trim()) rows.push({ k: 'Cidade', v: String(s.cidade).trim() });
    if (String(s.nome).trim()) rows.push({ k: 'Nome', v: String(s.nome).trim() });

    const lines = ['Olá, Zawaj! Quero um orçamento de camisas personalizadas.', ''];
    rows.forEach((r) => lines.push(r.k + ': ' + r.v));
    if (estampada && s.arte === 'criar') lines.push('', 'Criação da arte: sinal de R$ 50, descontado do pedido.');
    if (hasEstimate) lines.push('Estimativa do site: ' + estimate);
    lines.push('', 'Podemos continuar?');
    const orderWaLink = waUrl(lines.join('\n'));
    const waLink = waUrl('Olá, Zawaj! Quero fazer um orçamento de camisas.');

    const emptyText = mostrarPrecos
      ? 'Escolha o modelo e a quantidade para ver a estimativa aqui.'
      : 'O resumo do seu pedido aparece aqui. O valor é combinado com você no WhatsApp.';
    const footNote = mostrarPrecos
      ? 'Valor estimado. O preço final depende da arte, dos tamanhos e do frete, e é confirmado por nós no WhatsApp.'
      : 'O valor final depende da arte, dos tamanhos e do frete, e é confirmado por nós no WhatsApp.';

    /* ================= ESTAMPAS AUTORAIS ================= */
    const CATS = [
      { id: 'todas', label: 'Todas' },
      { id: 'jiujitsu', label: 'Jiu-Jitsu' },
      { id: 'fitness', label: 'Fitness' },
      { id: 'zawaj', label: 'Logo Zawaj' },
      { id: 'diadospais', label: 'Dia dos Pais' },
      { id: 'natal', label: 'Natal' },
      { id: 'religiosas', label: 'Gospel' },
      { id: 'infantil', label: 'Infantil' }
    ];
    const catLabelOf = (id) => (CATS.filter((c) => c.id === id)[0] || { label: '' }).label;
    const PRODUTOS = [
      {
        id: 'oversize-zawaj-grafite',
        cat: 'zawaj',
        nome: 'Camiseta Oversize Zawaj · Grafite',
        modelo: 'Oversize em algodão fio 30 penteado premium',
        cor: 'Grafite',
        desc: 'Modelagem oversize em algodão fio 30 penteado premium, na cor grafite. Zawaj em letra cursiva branca na frente e o monograma ZWJ grande, também em branco, nas costas. Tamanhos do P ao GG.',
        preco: 59,
        png: true,
        imgFront: 'img/accf873b50511999d39669d0f9e1d4db.webp',
        imgBack: 'img/4db1b69b2ef5c1aae7a5a9a6e8dbc2dc.webp'
      },
      {
        id: 'zawaj-fitness-verde',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Verde',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Verde',
        desc: 'Camiseta de treino em poliamida 100%, na cor verde, com o logo Z da Zawaj em verde-claro no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/b77bf2d933c8fa4fb327f494805fd5d2.webp'
      },
      {
        id: 'zawaj-fitness-bege',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Bege',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Bege',
        desc: 'Camiseta de treino em poliamida 100%, na cor bege, com o logo Z da Zawaj em tom creme no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/9baf9125e8d2b5af861460af52d6593d.webp'
      },
      {
        id: 'zawaj-fitness-marinho',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Azul-marinho',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Azul-marinho',
        desc: 'Camiseta de treino em poliamida 100%, na cor azul-marinho, com o logo Z da Zawaj em azul-escuro, tom sobre tom no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/525b854a97e92bd1be4ef2a1637cde34.webp'
      },
      {
        id: 'zawaj-fitness-royal',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Azul royal',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Azul royal',
        desc: 'Camiseta de treino em poliamida 100%, na cor azul royal, com o logo Z da Zawaj em azul-claro no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/fcde68c07eaf05dab6b3185161e45564.webp'
      },
      {
        id: 'zawaj-fitness-preto',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Preto',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Preto',
        desc: 'Camiseta de treino em poliamida 100%, na cor preta, com o logo Z da Zawaj em preto, tom sobre tom no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/f37cafeabe5c1e77547e4f2eefb1d5f9.webp'
      },
      {
        id: 'zawaj-fitness-roxo',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Roxo',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Roxo',
        desc: 'Camiseta de treino em poliamida 100%, na cor roxa, com o logo Z da Zawaj em lilás no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/2e7e3ef6953ecfd25a8d308a4cb1ec7f.webp'
      },
      {
        id: 'zawaj-fitness-branco',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Branco',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Branco',
        desc: 'Camiseta de treino em poliamida 100%, na cor branca, com o logo Z da Zawaj em branco, tom sobre tom no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/fc30c617f06d309a3bc850b929f206d4.webp'
      },
      {
        id: 'zawaj-fitness-vermelho',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Vermelho',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Vermelho',
        desc: 'Camiseta de treino em poliamida 100%, na cor vermelha, com o logo Z da Zawaj em vermelho, tom sobre tom no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/d9481c1397610300ba5cd5581bcaa7c6.webp'
      },
      {
        id: 'zawaj-fitness-pink',
        cat: 'fitness',
        nome: 'Camiseta Zawaj Fitness · Pink',
        modelo: 'Camiseta de treino em poliamida 100%',
        cor: 'Pink',
        desc: 'Camiseta de treino em poliamida 100%, na cor pink, com o logo Z da Zawaj em rosa-claro no peito. Tamanhos do PP ao GG.',
        preco: 55,
        promo: true,
        png: true,
        sizes: ['PP', 'P', 'M', 'G', 'GG'],
        imgFront: 'img/04d997f9511eee79a6b9e40648839dfb.webp'
      }
    ];
    const SIZES = ['P', 'M', 'G', 'GG'];
    const REGIOES = [
      { id: 'ce', label: 'Ceará', frete: 15 },
      { id: 'ne', label: 'Nordeste (fora do CE)', frete: 22 },
      { id: 'se', label: 'Sudeste', frete: 28 },
      { id: 'sul', label: 'Sul', frete: 30 },
      { id: 'co', label: 'Centro-Oeste', frete: 30 },
      { id: 'n', label: 'Norte', frete: 36 }
    ];
    const regiao = REGIOES.filter((r) => r.id === s.regiao)[0] || null;
    const regiaoOptions = REGIOES.map((r) => ({
      label: r.label,
      selected: s.regiao === r.id,
      sel: selChip(s.regiao === r.id),
      pick: () => set({ regiao: r.id })
    }));

    const catCount = (id) => (id === 'todas' ? PRODUTOS.length : PRODUTOS.filter((p) => p.cat === id).length);
    const catOptions = CATS.map((c) => ({
      label: c.label + (catCount(c.id) > 0 ? '' : ' · em breve'),
      selected: s.cat === c.id,
      sel: selChip(s.cat === c.id),
      pick: () => set({ cat: c.id })
    }));
    const shown = s.cat === 'todas' ? PRODUTOS : PRODUTOS.filter((p) => p.cat === s.cat);
    const emptyCatTitle = s.cat === 'todas' ? 'Novas estampas em breve' : 'Estampas de ' + catLabelOf(s.cat) + ' em breve';
    const avisoWaHref = waUrl('Olá, Zawaj! Quero ser avisado quando chegarem estampas de ' + (s.cat === 'todas' ? 'novas categorias' : catLabelOf(s.cat)) + '.');

    const getCart = () => (Array.isArray(this.S().cart) ? this.S().cart : []);
    const findProd = (pid) => PRODUTOS.filter((x) => x.id === pid)[0] || null;
    const addToCart = (pid, size) => {
      const c = getCart();
      const found = c.filter((it) => it.id === pid && it.size === size)[0];
      const next = found
        ? c.map((it) => (it === found ? Object.assign({}, it, { qty: Math.min(99, it.qty + 1) }) : it))
        : c.concat([{ id: pid, size: size, qty: 1 }]);
      set({ cart: next });
    };
    const changeQty = (pid, size, delta) => {
      const next = getCart()
        .map((it) => ((it.id === pid && it.size === size) ? Object.assign({}, it, { qty: Math.min(99, it.qty + delta) }) : it))
        .filter((it) => it.qty > 0);
      set({ cart: next });
    };
    const removeItem = (pid, size) => set({ cart: getCart().filter((it) => !(it.id === pid && it.size === size)) });

    const cart = getCart();
    /* ===== Campanha de lançamento: a partir de PROMO_MIN camisas da promoção, cada uma sai por PROMO_PRECO ===== */
    const PROMO_MIN = 3;
    const PROMO_PRECO = 33;
    const promoQty = cart.reduce((a, it) => { const p = PRODUTOS.filter((x) => x.id === it.id)[0]; return a + (p && p.promo ? it.qty : 0); }, 0);
    const promoAtiva = promoQty >= PROMO_MIN;
    const precoDe = (p) => (p && p.promo && promoAtiva ? PROMO_PRECO : (p ? p.preco : 0));
    const promoFalta = Math.max(0, PROMO_MIN - promoQty);
    const promoMsg = promoAtiva
      ? 'Promoção ativada: cada camisa da linha Fitness sai por ' + money(PROMO_PRECO) + '.'
      : (promoQty > 0 ? 'Falta' + (promoFalta === 1 ? '' : 'm') + ' ' + promoFalta + (promoFalta === 1 ? ' camisa' : ' camisas') + ' da linha Fitness para cada uma sair por ' + money(PROMO_PRECO) + '.' : 'Lançamento: leve 3 camisas da linha Fitness por ' + money(PROMO_MIN * PROMO_PRECO) + ' (' + money(PROMO_PRECO) + ' cada). Pode misturar cores e tamanhos.');
    const backs = s.backs || {};
    const produtos = shown.map((p) => {
      const size = (s.sizes || {})[p.id] || '';
      const ready = !!size;
      const showBack = !!backs[p.id] && !!p.imgBack;
      const inCartQty = cart.filter((it) => it.id === p.id).reduce((a, it) => a + it.qty, 0);
      return {
        id: p.id,
        nome: p.nome,
        desc: p.desc,
        catLabel: catLabelOf(p.cat),
        img: showBack ? p.imgBack : p.imgFront,
        hasBack: !!p.imgBack,
        imgStyle: p.png ? 'object-fit:contain; padding:12px; box-sizing:border-box; background:radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%);' : 'object-fit:cover;',
        views: [
          { label: 'Frente', selected: !showBack, sel: selChip(!showBack), pick: () => set({ backs: Object.assign({}, this.S().backs, { [p.id]: false }) }) },
          { label: 'Costas', selected: showBack, sel: selChip(showBack), pick: () => set({ backs: Object.assign({}, this.S().backs, { [p.id]: true }) }) }
        ],
        preco: money(p.preco),
        promo: !!p.promo,
        promoTxt: 'Leve 3 por ' + money(PROMO_MIN * PROMO_PRECO) + ' · ' + money(PROMO_PRECO) + ' cada',
        sizes: (p.sizes || SIZES).map((z) => ({
          label: z,
          selected: size === z,
          sel: selChip(size === z),
          pick: () => set({ sizes: Object.assign({}, this.S().sizes, { [p.id]: z }) })
        })),
        notReady: !ready,
        buyLabel: ready ? 'Adicionar ao carrinho' : 'Escolha o tamanho',
        buyStyle: ready ? 'background:#7C3AED; opacity:1;' : 'background:#7C3AED; opacity:0.5; cursor:not-allowed;',
        addToCart: () => { if (size) addToCart(p.id, size); },
        inCart: inCartQty > 0,
        inCartText: '✓ No carrinho: ' + inCartQty + (inCartQty === 1 ? ' peça' : ' peças') + '. Ver carrinho'
      };
    });

    const cartRows = cart.map((it) => {
      const p = findProd(it.id);
      return p ? {
        nome: p.nome,
        size: it.size,
        corTxt: p.cor ? 'Cor ' + p.cor + ' · ' : '',
        qty: it.qty,
        unit: money(precoDe(p)),
        lineTotal: money(precoDe(p) * it.qty),
        de: p.promo && promoAtiva ? money(p.preco) : '',
        minus: () => changeQty(it.id, it.size, -1),
        plus: () => changeQty(it.id, it.size, 1),
        remove: () => removeItem(it.id, it.size)
      } : null;
    }).filter((r) => r !== null);

    /* ---------- CEP: estado pela faixa numérica (sem internet) + bairro pelo ViaCEP ---------- */
    const UF_FAIXAS = [
      [1000, 19999, 'SP'], [20000, 28999, 'RJ'], [29000, 29999, 'ES'], [30000, 39999, 'MG'],
      [40000, 48999, 'BA'], [49000, 49999, 'SE'], [50000, 56999, 'PE'], [57000, 57999, 'AL'],
      [58000, 58999, 'PB'], [59000, 59999, 'RN'], [60000, 63999, 'CE'], [64000, 64999, 'PI'],
      [65000, 65999, 'MA'], [66000, 68899, 'PA'], [68900, 68999, 'AP'], [69000, 69299, 'AM'],
      [69300, 69399, 'RR'], [69400, 69899, 'AM'], [69900, 69999, 'AC'], [70000, 72799, 'DF'],
      [72800, 72999, 'GO'], [73000, 73699, 'DF'], [73700, 76799, 'GO'], [76800, 76999, 'RO'],
      [77000, 77999, 'TO'], [78000, 78899, 'MT'], [79000, 79999, 'MS'], [80000, 87999, 'PR'],
      [88000, 89999, 'SC'], [90000, 99999, 'RS']
    ];
    const ZONA_UF = { CE: 'ce', MA: 'ne', PI: 'ne', RN: 'ne', PB: 'ne', PE: 'ne', AL: 'ne', SE: 'ne', BA: 'ne',
      SP: 'se', RJ: 'se', ES: 'se', MG: 'se', PR: 's', SC: 's', RS: 's', DF: 'co', GO: 'co', MT: 'co', MS: 'co',
      PA: 'n', AP: 'n', AM: 'n', RR: 'n', AC: 'n', RO: 'n', TO: 'n' };
    const ufDoCep = (d) => { const n = parseInt(d.slice(0, 5), 10); const f = UF_FAIXAS.filter((x) => n >= x[0] && n <= x[1])[0]; return f ? f[2] : ''; };
    const fmtCep = (d) => (d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5, 8) : d);
    const calcFrete = () => {
      const d = String(this.S().cepInput || '').replace(/\D/g, '').slice(0, 8);
      if (d.length !== 8) { set({ cepErr: 'Digite os 8 números do CEP.', cepInfo: null, freteOpt: '' }); return; }
      const uf = ufDoCep(d);
      if (!uf) { set({ cepErr: 'CEP não encontrado. Confira os números.', cepInfo: null, freteOpt: '' }); return; }
      const n = parseInt(d, 10);
      const fortaleza = n >= 60000000 && n <= 61599999;
      const base = { cep: fmtCep(d), uf: uf, cidade: fortaleza ? 'Fortaleza' : '', bairro: '', zona: ZONA_UF[uf], fortaleza: fortaleza };
      set({ cepErr: '', cepInfo: Object.assign({}, base, { cidade: base.cidade || ('Estado: ' + uf), uf: base.cidade ? uf : '' }), freteOpt: fortaleza ? 'uber' : 'pac', cepLoading: true });
      try {
        fetch('https://viacep.com.br/ws/' + d + '/json/').then((r) => r.json()).then((j) => {
          if (!j || j.erro) { set({ cepLoading: false }); return; }
          const fz = String(j.localidade || '').toLowerCase() === 'fortaleza';
          const cur = this.S();
          set({ ckRua: cur.ckRua || j.logradouro || '', ckBairro: cur.ckBairro || j.bairro || '' });
          set({ cepLoading: false, cepInfo: Object.assign({}, base, { cidade: j.localidade || base.cidade, uf: j.uf || uf, bairro: j.bairro || '', fortaleza: fz, zona: ZONA_UF[j.uf] || base.zona }),
            freteOpt: (!fz && cur.freteOpt === 'uber') ? 'pac' : cur.freteOpt });
        }).catch(() => set({ cepLoading: false }));
      } catch (err) { set({ cepLoading: false }); }
    };
    const cartCount = cart.reduce((a, it) => a + it.qty, 0);
    const subtotal = cart.reduce((a, it) => { const p = findProd(it.id); return a + (p ? precoDe(p) * it.qty : 0); }, 0);
    /* ================= SIMULADOR DE FRETE (estimativa) =================
       Valores aproximados: ajuste aqui. Origem: CEP 60824-230 (Fortaleza).
       Quando o site for ao ar, trocar por cotação real (Melhor Envio, SuperFrete...). */
    const FRETE_UBER = { valor: 15, prazo: 'no mesmo dia ou no seguinte' };
    const FRETE_TABELA = {
      ce: { label: 'Ceará',        pac: 20, sedex: 28, pacDias: '3 a 6 dias úteis',  sedexDias: '1 a 3 dias úteis' },
      ne: { label: 'Nordeste',     pac: 26, sedex: 40, pacDias: '5 a 9 dias úteis',  sedexDias: '2 a 4 dias úteis' },
      se: { label: 'Sudeste',      pac: 32, sedex: 58, pacDias: '7 a 12 dias úteis', sedexDias: '3 a 5 dias úteis' },
      s:  { label: 'Sul',          pac: 35, sedex: 66, pacDias: '8 a 13 dias úteis', sedexDias: '3 a 6 dias úteis' },
      co: { label: 'Centro-Oeste', pac: 34, sedex: 62, pacDias: '7 a 12 dias úteis', sedexDias: '3 a 5 dias úteis' },
      n:  { label: 'Norte',        pac: 38, sedex: 72, pacDias: '9 a 15 dias úteis', sedexDias: '4 a 7 dias úteis' }
    };
    const FRETE_PECA_EXTRA = { pac: 3, sedex: 5 }; /* por peça a partir da 2ª */
    const cepInfo = s.cepInfo || null;
    const extraPecas = Math.max(0, cartCount - 1);
    let freteOptsRaw = [];
    if (cepInfo) {
      if (cepInfo.fortaleza) {
        freteOptsRaw.push({ id: 'uber', label: 'Uber Moto', prazo: 'Fortaleza · ' + FRETE_UBER.prazo, v: FRETE_UBER.valor, pre: 'a partir de ' });
      }
      const t = FRETE_TABELA[cepInfo.zona];
      if (t) {
        freteOptsRaw.push({ id: 'pac', label: 'Correios PAC', prazo: t.pacDias, v: t.pac + extraPecas * FRETE_PECA_EXTRA.pac, pre: '' });
        freteOptsRaw.push({ id: 'sedex', label: 'Correios SEDEX', prazo: t.sedexDias, v: t.sedex + extraPecas * FRETE_PECA_EXTRA.sedex, pre: '' });
      }
    }
    const freteSel = freteOptsRaw.filter((o) => o.id === s.freteOpt)[0] || null;
    const cartHasFrete = !!freteSel && cartCount > 0;
    const freteVal = cartHasFrete ? freteSel.v : 0;
    const freteOpts = freteOptsRaw.map((o) => ({
      label: o.label,
      prazo: o.prazo,
      valor: money(o.v),
      pre: o.pre,
      selected: s.freteOpt === o.id,
      style: s.freteOpt === o.id ? 'background:rgba(124,58,237,0.22); border:2px solid #A78BFA;' : 'background:#17171E; border:2px solid #3A3A47;',
      pick: () => set({ freteOpt: o.id })
    }));
    const cepPlace = cepInfo ? (cepInfo.bairro ? cepInfo.bairro + ', ' : '') + cepInfo.cidade + (cepInfo.uf ? ' / ' + cepInfo.uf : '') : '';
    const cartTotal = subtotal + freteVal;
    const cartLines = ['Olá, Zawaj! Quero finalizar este pedido:', ''];
    cart.forEach((it) => {
      const p = findProd(it.id);
      if (p) cartLines.push(it.qty + 'x ' + p.nome + ' (tamanho ' + it.size + '): ' + money(precoDe(p) * it.qty));
    });
    if (promoAtiva) cartLines.push('', 'Promoção de lançamento: ' + promoQty + ' camisas Fitness a ' + money(PROMO_PRECO) + ' cada');
    cartLines.push('', 'Subtotal: ' + money(subtotal));
    if (cartHasFrete) {
      cartLines.push('Frete estimado (' + freteSel.label + '): ' + (freteSel.pre || '') + money(freteVal));
      cartLines.push('Total estimado: ' + money(cartTotal));
      cartLines.push('', 'Meu CEP: ' + cepInfo.cep + ' (' + cepPlace + ')');
    } else {
      cartLines.push('Total dos produtos (sem frete): ' + money(subtotal));
      cartLines.push('', 'Meu CEP: ' + (cepInfo ? cepInfo.cep + ' (' + cepPlace + ')' : ''));
    }
    const cartWaHref = waUrl(cartLines.join('\n'));

    /* ================= PAGAMENTO (InfinitePay · checkout integrado) =================
       Conta: InfiniteTag sem o "$". O site cria o link de pagamento, o cliente paga
       (cartão ou Pix) e volta para cá; o site confere o pagamento e monta a mensagem do WhatsApp. */
    const IP_HANDLE = 'walmir-luiz-c4u';
    const IP_API = 'https://api.checkout.infinitepay.io';
    const PAY_KEY = 'zawaj_pedido_';
    const store = {
      get: (k) => { try { return JSON.parse(window.localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
      set: (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
    };
    const digits = (v) => String(v || '').replace(/\D/g, '');
    const fmtFone = (d) => {
      d = d.slice(0, 11);
      if (d.length <= 2) return d;
      if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
      return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    };
    const novoPedido = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      return 'ZWJ-' + pad(d.getDate()) + pad(d.getMonth() + 1) + '-' + String(Math.floor(1000 + Math.random() * 9000));
    };
    const metodoTxt = (m, parc) => (m === 'pix' ? 'Pix' : (m === 'credit_card' ? 'Cartão de crédito' + (parc > 1 ? ' em ' + parc + 'x' : ' à vista') : ''));
    const pedidoMsg = (o, r) => {
      const L = ['Olá, Zawaj! Acabei de fazer um pedido pelo site.', ''];
      if (r && r.paid) L.push('✅ Pagamento confirmado pela InfinitePay');
      else L.push('⏳ Pagamento ainda em verificação');
      L.push('', '*Pedido:* ' + (o ? o.nsu : r.nsu));
      if (o) {
        L.push('*Cliente:* ' + o.cliente.nome, '*WhatsApp:* ' + o.cliente.fone, '', '*Itens:*');
        o.itens.forEach((it) => {
          L.push('• ' + it.qty + 'x ' + it.nome);
          L.push('   Modelo: ' + (it.modelo || '-') + ' | Cor: ' + (it.cor || '-') + ' | Tamanho: ' + it.size + ' | ' + money(it.preco * it.qty));
        });
        if (o.promo) L.push('', '🎉 Promoção de lançamento: camisas Fitness a ' + money(PROMO_PRECO) + ' cada');
        L.push('', '*Frete:* ' + o.frete.label + ' (estimado): ' + money(o.frete.valor));
        L.push('*Total do pedido:* ' + money(o.total));
        const e = o.endereco;
        L.push('', '*Endereço de entrega:*', e.rua + ', ' + e.num + (e.comp ? ', ' + e.comp : '') + ' - ' + e.bairro, e.cidade + '/' + e.uf + ' - CEP ' + e.cep);
      }
      if (r && (r.metodo || r.pago)) {
        L.push('', '*Pagamento:* ' + (r.metodo || '-') + (r.pago ? ' · valor pago ' + money(r.pago) : ''));
      }
      if (r && r.receipt) L.push('*Comprovante:* ' + r.receipt);
      return L.join('\n');
    };
    const checarPagamento = (ret) => {
      set({ pay: Object.assign({}, ret, { status: 'checking' }) });
      try {
        fetch(IP_API + '/payment_check', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ handle: IP_HANDLE, order_nsu: ret.nsu, transaction_nsu: ret.tnsu, slug: ret.slug })
        }).then((r) => r.json()).then((j) => {
          const paid = !!(j && j.success && j.paid);
          const cur = this.S().pay || ret;
          set({ pay: Object.assign({}, cur, {
            status: paid ? 'paid' : 'unpaid', paid: paid,
            pago: j && j.paid_amount ? j.paid_amount / 100 : (j && j.amount ? j.amount / 100 : 0),
            metodo: metodoTxt((j && j.capture_method) || ret.method, (j && j.installments) || 1) || cur.metodo
          }) });
          if (paid) set({ cart: [] });
        }).catch(() => { const cur = this.S().pay || ret; set({ pay: Object.assign({}, cur, { status: 'error' }) }); });
      } catch (e) { set({ pay: Object.assign({}, ret, { status: 'error' }) }); }
    };
    if (!this._payInit) {
      this._payInit = true;
      try {
        const q = new URLSearchParams(window.location.search);
        /* link direto para uma linha da coleção: ?linha=fitness (ou #linha-fitness) */
        const hm = String(window.location.hash || '').match(/^#linha-([\w-]+)/);
        const linha = q.get('linha') || (hm ? hm[1] : '');
        if (linha && CATS.some((c) => c.id === linha)) setTimeout(() => set({ cat: linha, catOpen: true }), 0);
        const nsu = q.get('order_nsu');
        if (nsu && /^ZWJ-/.test(nsu)) {
          const ret = { nsu: nsu, tnsu: q.get('transaction_nsu') || '', slug: q.get('slug') || '', receipt: q.get('receipt_url') || '', method: q.get('capture_method') || '' };
          ret.metodo = metodoTxt(ret.method, 1);
          setTimeout(() => checarPagamento(ret), 0);
        }
      } catch (e) { /* fora do navegador */ }
    }
    const pay = s.pay || null;
    const payOrder = pay ? store.get(PAY_KEY + pay.nsu) : null;
    const payOk = !!(pay && pay.status === 'paid');
    const payChecking = !!(pay && pay.status === 'checking');
    const precisaCidade = !!(cepInfo && /^Estado:/.test(cepInfo.cidade || ''));
    const cidadeFinal = precisaCidade ? String(s.ckCidade || '').trim() : (cepInfo ? cepInfo.cidade : '');
    const ufFinal = cepInfo ? (cepInfo.uf || ufDoCep(digits(cepInfo.cep))) : '';
    const ckEnd = { rua: String(s.ckRua || '').trim(), num: String(s.ckNum || '').trim(), comp: String(s.ckComp || '').trim(), bairro: String(s.ckBairro || '').trim() };
    const pagar = () => {
      const c = this.S();
      if (c.ckLoading) return;
      const nome = String(c.ckNome || '').trim();
      const fone = digits(c.ckFone);
      let err = '';
      if (!cart.length) err = 'Seu carrinho está vazio.';
      else if (!cepInfo || !freteSel) err = 'Calcule o frete com o seu CEP e escolha a forma de entrega.';
      else if (nome.split(/\s+/).length < 2) err = 'Digite o seu nome completo.';
      else if (fone.length < 10) err = 'Digite o seu WhatsApp com DDD.';
      else if (!ckEnd.rua || !ckEnd.num || !ckEnd.bairro || !cidadeFinal) err = 'Preencha rua, número, bairro e cidade do endereço de entrega.';
      if (err) { set({ ckErr: err }); return; }
      const nsu = novoPedido();
      const itens = cart.map((it) => { const p = findProd(it.id); return p ? { nome: p.nome, modelo: p.modelo || '', cor: p.cor || '', size: it.size, qty: it.qty, preco: precoDe(p) } : null; }).filter(Boolean);
      const pedido = {
        nsu: nsu, criado: Date.now(),
        cliente: { nome: nome, fone: fmtFone(fone) },
        itens: itens,
        frete: { label: freteSel.label, valor: freteSel.v },
        total: subtotal + freteSel.v,
        promo: promoAtiva,
        endereco: Object.assign({}, ckEnd, { cidade: cidadeFinal, uf: ufFinal, cep: cepInfo.cep })
      };
      store.set(PAY_KEY + nsu, pedido);
      const items = itens.map((it) => ({ description: it.nome + ' · Tam. ' + it.size, price: Math.round(it.preco * 100), quantity: it.qty }));
      items.push({ description: 'Frete · ' + freteSel.label, price: Math.round(freteSel.v * 100), quantity: 1 });
      let redirect = '';
      try { redirect = window.location.origin + window.location.pathname; } catch (e) { redirect = ''; }
      const body = {
        handle: IP_HANDLE, items: items, order_nsu: nsu, redirect_url: redirect,
        customer: { name: nome, phone_number: '+55' + fone.replace(/^55(?=\d{10,11}$)/, '') },
        address: { cep: digits(cepInfo.cep), street: ckEnd.rua, number: ckEnd.num, neighborhood: ckEnd.bairro, complement: ckEnd.comp, city: cidadeFinal, state: ufFinal }
      };
      set({ ckErr: '', ckLoading: true });
      try {
        fetch(IP_API + '/links', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
          .then((r) => r.json())
          .then((j) => {
            if (j && j.url) { window.location.href = j.url; return; }
            set({ ckLoading: false, ckErr: 'Não conseguimos abrir o pagamento agora. Tente de novo ou finalize pelo WhatsApp.' });
          })
          .catch(() => set({ ckLoading: false, ckErr: 'Sem conexão com o pagamento. Tente de novo ou finalize pelo WhatsApp.' }));
      } catch (e) { set({ ckLoading: false, ckErr: 'Não conseguimos abrir o pagamento. Finalize pelo WhatsApp.' }); }
    };
    const payVals = {
      payOpen: !!pay,
      payTitle: payOk ? 'Pagamento confirmado!' : (payChecking ? 'Conferindo o pagamento…' : 'Pedido recebido'),
      payText: payOk
        ? 'Agora toque no botão abaixo para enviar o pedido e o comprovante para o nosso WhatsApp. É por lá que combinamos a produção e a entrega.'
        : (payChecking ? 'Estamos confirmando o seu pagamento com a InfinitePay. Leva só alguns segundos.'
          : 'Ainda não conseguimos confirmar o pagamento. Se você já pagou, envie o pedido no WhatsApp que conferimos por aqui.'),
      payIconStyle: payOk ? 'background:#25D366; color:#06210F;' : 'background:#3A3A47; color:#F1F2F5;',
      payNsu: pay ? pay.nsu : '',
      payHasValor: !!(pay && (pay.pago || payOrder)),
      payValor: pay ? money(pay.pago || (payOrder ? payOrder.total : 0)) : '',
      payHasMetodo: !!(pay && pay.metodo),
      payMetodo: pay ? (pay.metodo || '') : '',
      payWaHref: pay ? waUrl(pedidoMsg(payOrder, pay)) : '#',
      payWaLabel: payOk ? 'Enviar pedido no WhatsApp' : 'Enviar pedido no WhatsApp',
      payCanRetry: !!(pay && (pay.status === 'unpaid' || pay.status === 'error')),
      payRetry: () => { if (pay) checarPagamento(pay); },
      payHasReceipt: !!(pay && pay.receipt),
      payReceipt: pay ? pay.receipt : '',
      payClose: () => {
        set({ pay: null });
        try { window.history.replaceState(null, '', window.location.pathname); } catch (e) { /* nada */ }
      },
      ckNome: s.ckNome || '', setCkNome: (e) => set({ ckNome: e.target.value, ckErr: '' }),
      ckFone: s.ckFone || '', setCkFone: (e) => set({ ckFone: fmtFone(digits(e.target.value)), ckErr: '' }),
      ckRua: s.ckRua || '', setCkRua: (e) => set({ ckRua: e.target.value, ckErr: '' }),
      ckNum: s.ckNum || '', setCkNum: (e) => set({ ckNum: e.target.value, ckErr: '' }),
      ckComp: s.ckComp || '', setCkComp: (e) => set({ ckComp: e.target.value }),
      ckBairro: s.ckBairro || '', setCkBairro: (e) => set({ ckBairro: e.target.value, ckErr: '' }),
      ckSemCep: !cepInfo,
      ckPrecisaCidade: precisaCidade, ckCidade: s.ckCidade || '', setCkCidade: (e) => set({ ckCidade: e.target.value, ckErr: '' }),
      cepFmt: cepInfo ? cepInfo.cep : '',
      ckHasErr: !!s.ckErr, ckErr: s.ckErr || '',
      pagar: pagar,
      pagarLabel: s.ckLoading ? 'Abrindo o pagamento…' : 'Pagar com cartão ou Pix · ' + money(subtotal + (freteSel ? freteSel.v : 0))
    };
    const cartNote = cartHasFrete
      ? 'Frete estimado, cobrado junto com as camisas. Se o valor real ficar diferente, combinamos pelo WhatsApp.'
      : 'Digite o seu CEP acima para calcular o frete.';

    /* ================= PRODUÇÕES DE CLIENTES =================
       Para adicionar uma produção, copie um bloco abaixo e preencha.
       cat: 'empresa' | 'equipe' | 'evento' | 'marca'
       Campos vazios ('') não aparecem no site. A mais recente fica em primeiro.
       fotos: a primeira é a capa; com mais de uma, aparecem botões para trocar. */
    const PROD_CATS = [
      { id: 'todas', label: 'Todas' },
      { id: 'empresa', label: 'Empresas' },
      { id: 'equipe', label: 'Equipes e academias' },
      { id: 'evento', label: 'Eventos' },
      { id: 'marca', label: 'Marcas e lojas' }
    ];
    const PRODUCOES = [
      {
        id: 'tiacarol',
        cat: 'equipe',
        cliente: 'Rashguard Tia Carol Personal',
        desc: 'Rashguard feminina preta de manga longa, com o logo AC Tia Carol Personal e os ícones de jiu-jitsu, natação e funcional no peito, e Professora com Natação, Funcional e Jiu-Jitsu nas costas.',
        modelo: 'Rashguard feminina manga longa em lycra', tecnica: 'Sublimação',
        fotos: [
          { label: 'Frente', src: 'img/d7d90491af4c22390f4180c5d9a94e10.webp', alt: 'Frente da rashguard preta com o logo AC Tia Carol Personal no peito', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/21fd717b89af7d151cabe98031ee01e9.webp', alt: 'Costas da rashguard com Professora, Natação, Funcional e Jiu-Jitsu e um coração rosa', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/93f5c6254dddde90f32684237d8c0d95.webp', costas: 'img/6fe6f95904084a19b5e19a97c9b0e1f5.webp' }
      },
      {
        id: 'fat',
        cat: 'equipe',
        cliente: 'Rashguard FAT',
        desc: 'Rashguard preta de manga curta com costuras em laranja. Na frente, FAT com a ilustração de jiu-jitsu e futebol americano; nas costas, o rinoceronte com a coroa e a frase No tatame ou no campo, a disciplina é a mesma.',
        modelo: 'Rashguard manga curta em lycra', tecnica: 'Sublimação',
        fotos: [
          { label: 'Frente', src: 'img/e19d9403616d7da6867ffc9e091fe572.webp', alt: 'Frente da rashguard preta FAT com a ilustração de um jogador de futebol americano e um lutador de jiu-jitsu', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/16eea73ddb7c442d0e94341de21231a7.webp', alt: 'Costas da rashguard com o rinoceronte, a coroa e a frase No tatame ou no campo, a disciplina é a mesma', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/8a3eca48ff338de6b0706ce25a505deb.webp', costas: 'img/3f8ae15c8f040a7568d5cb5754554e84.webp' }
      },
      {
        id: 'team2',
        cat: 'equipe',
        cliente: 'Rashguard BD Team',
        desc: 'Rashguard preta de manga longa com recortes vermelhos, o logo W2 no peito, BDTEAM na manga e, nas costas, o selo Team2 de muay thai, jiu jitsu e mma.',
        modelo: 'Rashguard manga longa em lycra', tecnica: 'Sublimação',
        fotos: [
          { label: 'Frente', src: 'img/bd5a147043e47d0d27795e14f4d564d4.webp', alt: 'Frente da rashguard preta com o logo W2 no peito e BDTEAM na manga', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/2d131dd9902b59d7cc2fdbad237a0fd6.webp', alt: 'Costas da rashguard com o selo Team2 de muay thai, jiu jitsu e mma', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/90c60c23c0e61e021636fba488a2fa97.webp', costas: 'img/6e235212e155666b24c8b7ae55833de0.webp' }
      },
      {
        id: 'teamellen',
        cat: 'equipe',
        cliente: 'Team Ellen · Personal',
        desc: 'Camiseta oversize preta da personal Ellen, com #team Ellen no peito e, nas costas, Personal com Fitness, Dance e Movement e o Instagram dela, em branco e rosa.',
        modelo: 'Oversize em algodão fio 30 penteado premium', tecnica: 'DTF, aplicação no peito e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/2b25096c699091f33f8dbe0e74bbcb36.webp', alt: 'Frente da camiseta oversize preta com #team Ellen no peito', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/e8ba823694d93ae2f39bae94bec03238.webp', alt: 'Costas da camiseta com Personal, Fitness, Dance, Movement e o Instagram @ellen_anselmo01', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/94f66ae65e21e1d4cbdb7e2fde28b42e.webp', costas: 'img/7c98123f0f6cfac6567a7f22501b4c9a.webp' }
      },
      {
        id: 'sparringday',
        cat: 'marca',
        cliente: 'Sparring Day',
        desc: 'Regata machão oversize preta da Sparring, com o nome em arco na frente e o selo Sparring Day com as luvas de boxe nas costas.',
        modelo: 'Regata machão oversize em algodão fio 30 penteado premium', tecnica: 'Silk, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/62f92f27f4d9c690f4ece62ee65a07f7.webp', alt: 'Frente da regata preta Sparring, com o nome em arco branco', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/09522995813f5ca2b87df30b67f65c73.webp', alt: 'Costas da regata com o selo Sparring Day e luvas de boxe', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/55d034fabb79762a4ef5285aa6ff556f.webp', costas: 'img/62518e2c8df228a33f2e82465a8000bf.webp' }
      },
      {
        id: 'studiowellness',
        cat: 'equipe',
        cliente: 'Studio Wellness',
        desc: 'Camisa preta de treino com o brasão dourado do Studio Wellness no peito.',
        modelo: 'Manga curta dry fit em poliamida, com proteção UV', tecnica: 'DTF dourado, aplicação no peito',
        fotos: [{ label: 'Frente', src: 'img/1738788e91a195c1db5f32080eeacf4b.webp', alt: 'Camisa preta do Studio Wellness com brasão dourado no peito', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }],
        /* visualização 3D: PNG sem fundo, 1600x2000. costas: '' quando não houver */
        view3d: { frente: 'img/e671c291baf82510c8c9f5f551574c05.webp', costas: '' }
      },
      {
        id: 'alicianebutterfly',
        cat: 'equipe',
        cliente: 'Aliciane Butterfly',
        desc: 'Camiseta verde para o studio de fisioterapia e pilates, com "Pilates, o movimento cura" na frente e o nome do studio e os contatos nas costas.',
        modelo: 'Manga curta dry fit em poliamida', tecnica: 'Silk (serigrafia), na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/a2fc6c3db439b43e2d320f5527bd0cb2.webp', alt: 'Frente da camiseta verde do Studio Aliciane Butterfly, com Pilates, o movimento cura', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/23b3ed0fa5b72c1d67fc5639fcfc4cb4.webp', alt: 'Costas da camiseta com Studio Fisioterapia e Pilates Aliciane Butterfly e os contatos', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/63f4690106077629245b269e44923d57.webp', costas: 'img/bf34842cd67f9c24f6aaa5fd7e35fb27.webp' }
      },
      {
        id: 'ibymotos-natal',
        cat: 'evento',
        cliente: 'IBY Motos · Natal',
        desc: 'Camisa vermelha para o evento de Natal da loja, com logo e gnomos natalinos na frente e mensagem de Feliz Natal e Próspero Ano Novo nas costas.',
        modelo: 'Manga curta em algodão fio 30 penteado premium', tecnica: 'DTF, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/9b59add8e1860fe10b193a919f02f367.webp', alt: 'Frente da camisa vermelha de Natal da IBY Motos, com logo e três gnomos natalinos', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/4fce06183f81f965f41cf067ab2b0a09.webp', alt: 'Costas da camisa com Feliz Natal e um Próspero Ano Novo', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/a0b05cf2f761f4def315ee2540f429ed.webp', costas: 'img/6dce6004f5a492fabdc6fb36ba12c4c8.webp' }
      },
      {
        id: 'sparring',
        cat: 'marca',
        cliente: 'Sparring',
        desc: 'Camisa da marca na cor azul marinho, com o nome em arco na frente e o selo da marca nas costas.',
        modelo: 'Manga curta dry fit tradicional', tecnica: 'Silk, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/b1e55f6fe79531d8d0ddbde5f316eff6.webp', alt: 'Frente da camisa azul marinho da Sparring, com o nome em arco dourado', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/b66063b0ac45c4ef7fd530cf3c914804.webp', alt: 'Costas da camisa Sparring com o selo Sparring Professional Training', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/e139b96c7f6bf8490efa3c33a435892f.webp', costas: 'img/78d0c93399bdd805d4e9864baebcd101.webp' }
      },
      {
        id: 'personallucas',
        cat: 'equipe',
        cliente: 'Personal Lucas',
        desc: 'Camisa de treino na cor verde musgo, com logo na frente e a frase "Seu ritmo. Seu processo." nas costas.',
        modelo: 'Manga curta dry fit em poliamida', tecnica: 'DTF, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/1fb3cddc397dd42058e6b2310ed40462.webp', alt: 'Frente da camisa verde musgo do Personal Lucas, com logo dourada no peito', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/e0bb97a94dd21f73b56f658f5f383615.webp', alt: 'Costas da camisa do Personal Lucas com a frase Seu ritmo. Seu processo.', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/a524ea6c976f3d2a81a8a68fa99ea6cb.webp', costas: 'img/30733fdd5b61540e46711141ac1ec71e.webp' }
      },
      {
        id: 'chicoizaura',
        cat: 'empresa',
        cliente: 'Chico Izaura Adventure',
        desc: 'Camisa manga longa para os passeios na Praia do Macapá. Toda sublimada, com logo na frente, coqueiros nas mangas e pôr do sol nas costas.',
        modelo: 'Manga longa dry fit com proteção UV', tecnica: 'Sublimação total (100%)',
        fotos: [
          { label: 'Frente', src: 'img/f616c3ed1e72d0dc8bebbab8829a1acc.webp', alt: 'Frente da camisa manga longa preta Chico Izaura Adventure, com logo no peito e coqueiros nas mangas', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/fbd0edf85cc9ea9532c110a3ef40b0a2.webp', alt: 'Costas da camisa Chico Izaura Adventure com o logo, os passeios e um pôr do sol na praia', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/8e5e20aefed388aa4006a6258658a12c.webp', costas: 'img/a7cdee00033c7be40699f25479ad36a2.webp' }
      },
      {
        id: 'minari',
        cat: 'empresa',
        cliente: 'Minari Locações',
        desc: 'Camisa manga longa azul marinho para a equipe, com logo e WhatsApp na frente e caminhão e retroescavadeira nas costas.',
        modelo: 'Manga longa', tecnica: 'Sublimação total (100%)',
        fotos: [
          { label: 'Frente', src: 'img/bcde008cfae51c8f07a77c6435d19530.webp', alt: 'Frente da camisa manga longa Minari Locações, azul marinho com faixas azuis e logo', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/8a4bd5aa065f963a6482c74a20b82596.webp', alt: 'Costas da camisa Minari Locações com caminhão, retroescavadeira e telefone', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/ba226aac961d1709e51727b21448a95a.webp', costas: 'img/1bffdcb29c4d463f31ef9b07f41771ab.webp' }
      },
      {
        id: 'bymotos',
        cat: 'empresa',
        cliente: 'IBY Motos · 17 anos',
        desc: 'Camiseta azul comemorativa dos 17 anos da loja, com "Eu faço parte dessa história" na frente e a arte dos 17 anos nas costas.',
        modelo: 'Manga curta em algodão fio 30 penteado premium', tecnica: 'Silk, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/ab73861a55b85366c6d931a12b41bd31.webp', alt: 'Frente da camiseta azul da IBY Motos com a frase Eu faço parte dessa história', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/03d4c9c23391917eb2acba49820867a7.webp', alt: 'Costas da camiseta IBY Motos com a arte 17 anos, A loja dos bons negócios', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/0bc883460fed2f1e80bab0757111b1f4.webp', costas: 'img/0cc8cb833c510806c3e5b710d2592f7d.webp' }
      },
      {
        id: 'jancarneiro-rosa',
        cat: 'equipe',
        cliente: 'Jan Carneiro Jiu-Jitsu · Rosa',
        desc: 'Camiseta rosa da equipe, com o selo Jan Carneiro Brazilian Jiu-Jitsu pequeno no peito e grande nas costas.',
        modelo: 'Manga curta em algodão fio 30 penteado premium', tecnica: 'Silk, aplicação no peito e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/2458bdac41c0baed518cf70bab58096f.webp', alt: 'Frente da camiseta rosa Jan Carneiro, com o selo pequeno no peito', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/3f3dfcd1bf6b61db3bdd05543369f82b.webp', alt: 'Costas da camiseta rosa com o selo Jan Carneiro Brazilian Jiu-Jitsu', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/5c2638414abcf9ff290ed3089fa09e53.webp', costas: 'img/113e0b4d0cf6d3d2fd24ba2b016eaaff.webp' }
      },
      {
        id: 'jancarneiro',
        cat: 'equipe',
        cliente: 'Jan Carneiro Jiu-Jitsu · Branca',
        desc: 'Camiseta branca da equipe, com o nome Jan Carneiro Jiu-Jitsu na frente e o selo Brazilian Jiu-Jitsu em azul nas costas.',
        modelo: 'Manga curta em algodão fio 30 penteado premium', tecnica: 'Silk, aplicação na frente e nas costas',
        fotos: [
          { label: 'Frente', src: 'img/4aed9fe0f1587682cffa9269d5b57084.webp', alt: 'Frente da camiseta branca com Jan Carneiro Jiu-Jitsu', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' },
          { label: 'Costas', src: 'img/d56af491882516bc8fa5d2daa0f170e5.webp', alt: 'Costas da camiseta branca com o selo azul Jan Carneiro Brazilian Jiu-Jitsu', fit: 'contain', bg: 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)' }
        ],
        view3d: { frente: 'img/d30d7b73a7a8b8bd3be36ac110a016ee.webp', costas: 'img/e73d55deb0d544feb44b6e6da3d48b8e.webp' }
      }
    ];
    const prodCatLabel = (id) => (PROD_CATS.filter((c) => c.id === id)[0] || { label: '' }).label;
    const prodCat = s.prodCat || 'todas';
    const prodCatOptions = PROD_CATS
      .filter((c) => c.id === 'todas' || PRODUCOES.some((x) => x.cat === c.id))
      .map((c) => ({
        label: c.label,
        selected: prodCat === c.id,
        sel: selChip(prodCat === c.id),
        pick: () => prodPick(c.id)
      }));
    const prodShown = prodCat === 'todas' ? PRODUCOES : PRODUCOES.filter((x) => x.cat === prodCat);
    const findTrack = () => { try { return document.getElementById('zj-prod-track'); } catch (e) { return null; } };
    const prodPick = (id) => {
      set({ prodCat: id, prodIdx: 0, prodAtStart: true, prodAtEnd: false });
      setTimeout(() => { const t = findTrack(); if (t) { t.scrollLeft = 0; this.prodSync(t); } }, 80);
    };
    const prodStep = (dir) => {
      const t = findTrack();
      if (!t) return;
      const cards = t.querySelectorAll('[data-card]');
      const stepW = cards.length > 1 ? (cards[1].offsetLeft - cards[0].offsetLeft) : t.clientWidth;
      try { t.scrollBy({ left: dir * stepW, behavior: 'smooth' }); } catch (e) { t.scrollLeft += dir * stepW; }
    };
    const producoes = prodShown.map((x) => {
      const f = x.fotos[0];
      return {
        cliente: x.cliente,
        catLabel: prodCatLabel(x.cat),
        img: f.src,
        alt: f.alt,
        pos: f.pos || 'center',
        fit: f.fit || 'cover',
        bg: f.bg || '#101015',
        open: () => set({ viewer3d: x.id, spin: 0, vAnim: '' })
      };
    });
    const nProd = prodShown.length;
    const prodIdx = Math.min(s.prodIdx || 0, Math.max(0, nProd - 1));

    /* ---------- camisa ampliada ---------- */
    const vIds = prodShown.map((x) => x.id);
    const vIdx = vIds.indexOf(s.viewer3d);
    const v3 = vIdx >= 0 ? prodShown[vIdx] : null;
    const has3d = (x) => !!(x.view3d && x.view3d.frente);
    const vFront = v3 ? (has3d(v3) ? v3.view3d.frente : v3.fotos[0].src) : '';
    const vBack = v3 ? (has3d(v3) ? (v3.view3d.costas || '') : ((v3.fotos[1] && v3.fotos[1].src) || '')) : '';
    const vDetails = v3 ? [
      { k: 'Modelo', v: v3.modelo }, { k: 'Técnica', v: v3.tecnica }
    ].filter((d) => String(d.v || '').trim() !== '') : [];
    const backOf = (x) => (has3d(x) ? (x.view3d.costas || '') : ((x.fotos[1] && x.fotos[1].src) || ''));
    const vGo = (dir, landOnBack) => {
      const c = this.S();
      const i = vIds.indexOf(c.viewer3d);
      if (i < 0 || vIds.length < 2) return;
      const ni = (i + dir + vIds.length) % vIds.length;
      const seq = c.vSeq ? 0 : 1;
      const tgt = prodShown[ni];
      set({ viewer3d: vIds[ni], spin: (landOnBack && backOf(tgt)) ? 180 : 0, vSeq: seq, vAnim: 'zj-in-' + (dir > 0 ? 'r' : 'l') + '-' + seq });
      setTimeout(() => {
        const t = findTrack();
        if (!t) return;
        const cards = t.querySelectorAll('[data-card]');
        if (cards[ni]) {
          try { t.scrollTo({ left: cards[ni].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' }); } catch (e) { /* nada */ }
        }
      }, 60);
    };
    const close3d = () => set({ viewer3d: '', spin: 0, vAnim: '' });
    const tilt = (e) => {
      try {
        if (e.pointerType === 'touch') return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const x = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
        const y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
        const t = el.querySelector('[data-tilt]');
        if (t) t.style.transform = 'rotateY(' + (x * 30).toFixed(2) + 'deg) rotateX(' + (-y * 22).toFixed(2) + 'deg)';
      } catch (err) { /* sem inclinação */ }
    };
    const untilt = (e) => {
      try {
        const t = e.currentTarget.querySelector('[data-tilt]');
        if (t) t.style.transform = 'rotateX(0deg) rotateY(0deg)';
      } catch (err) { /* nada */ }
    };
    const viewerKey = (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); vStep(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); vStep(-1); }
      else if (e.key === 'Escape') { e.preventDefault(); close3d(); }
    };

    /* ================= NAVEGAÇÃO (âncoras) ================= */
    const scrollToId = (id) => (e) => {
      try {
        if (e && e.preventDefault) e.preventDefault();
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) { /* sem rolagem */ }
    };
    const goTop = scrollToId('topo');
    const goProd = scrollToId('producoes');
    const goPers = scrollToId('personalizados');
    const goAut = scrollToId('colecao');
    const goCart = scrollToId('carrinho');
    const goCartFromCat = (e) => { if (e && e.preventDefault) e.preventDefault(); set({ catOpen: false }); setTimeout(() => goCart(), 60); };
    const closeCat = () => { set({ catOpen: false }); try { if (/[?&]linha=|#linha-/.test(window.location.search + window.location.hash)) window.history.replaceState(null, '', window.location.pathname); } catch (err) { /* nada */ } setTimeout(() => { try { const el = document.getElementById('colecao'); if (el) el.scrollIntoView({ block: 'start' }); } catch (err) { /* nada */ } }, 30); };
    const catKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); closeCat(); } };
    const goDuv = scrollToId('duvidas');
    const goComo = scrollToId('como-funciona');
    const goProdCat = (cat) => (e) => { prodPick(cat); goProd(e); };

    /* ---------- orçamento rápido ---------- */
    const qLines = ['Olá, Zawaj! Quero um orçamento de camisas personalizadas.', ''];
    if (String(s.qNome).trim()) qLines.push('Nome / empresa / equipe: ' + String(s.qNome).trim());
    if (String(s.qData).trim()) qLines.push('Data do evento: ' + String(s.qData).trim());
    if (String(s.qQtd).trim()) qLines.push('Quantidade aproximada: ' + String(s.qQtd).trim());
    qLines.push('', 'Podemos conversar?');
    const quickWaHref = waUrl(qLines.join('\n'));

    /* ---------- para quem fazemos ---------- */
    const CARD_BG = 'radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%)';
    const PUBLICOS = [
      { label: 'Empresas', desc: 'Uniformes e camisas para a equipe e para eventos da empresa.', img: 'img/bcde008cfae51c8f07a77c6435d19530.webp', cat: 'empresa' },
      { label: 'Equipes e academias', desc: 'Jiu-Jitsu, fitness, pilates, personal e grupos de treino.', img: 'img/1fb3cddc397dd42058e6b2310ed40462.webp', cat: 'equipe' },
      { label: 'Eventos', desc: 'Natal, aniversário da empresa, confraternizações e encontros.', img: 'img/9b59add8e1860fe10b193a919f02f367.webp', cat: 'evento' },
      { label: 'Marcas e lojas', desc: 'Coleções com a sua marca, para vender ou divulgar.', img: 'img/b1e55f6fe79531d8d0ddbde5f316eff6.webp', cat: 'marca' },
      { label: 'Igrejas e grupos', desc: 'Camisas para grupos, retiros, encontros e celebrações.', img: '', cat: '' }
    ];
    const publicos = PUBLICOS.map((x) => ({
      label: x.label,
      desc: x.desc,
      img: x.img,
      hasImg: !!x.img,
      noImg: !x.img,
      initial: x.label.charAt(0),
      bg: x.img ? CARD_BG : 'linear-gradient(140deg, #4338CA 0%, #16153A 100%)',
      cta: x.cat ? 'Ver produções' : 'Falar no WhatsApp',
      href: x.cat ? '#producoes' : waUrl('Olá, Zawaj! Quero camisas personalizadas para o meu grupo.'),
      go: x.cat ? goProdCat(x.cat) : () => {}
    }));

    /* ---------- depoimentos (mensagens reais de clientes no WhatsApp) ---------- */
    const DEPOIMENTOS = [
      { nome: 'Tainá Bastos', sub: '', msgs: ['Já recebi as blusas', 'Gostei muito do tecido e com certeza farei outras vezes', 'Muito obrigada 👏'] },
      { nome: 'Milena Mota', sub: '', msgs: ['Recebi as blusas, ficaram perfeitas', 'Obrigada!!!', 'Muito bom o trabalho'] },
      { nome: 'João Pedro Personal', sub: '', msgs: ['Deu certo sim', 'Ficou show', 'Era esse tecido que eu procurava'] },
      { nome: 'Aliciane Butterfly', sub: 'Studio de Fisioterapia e Pilates', msgs: ['Ficaram lindas 👏🤩🤩'] },
      { nome: 'José dos Anjos Neto', sub: '', msgs: ['Ficaram lindas', 'Parabéns'] }
    ];
    const DEP_CORES = ['#A78BFA', '#25D366', '#F59E0B', '#60A5FA', '#F472B6'];
    const depoimentos = DEPOIMENTOS.map((d, i) => ({
      nome: d.nome,
      sub: d.sub,
      temSub: !!d.sub,
      subLinha: d.sub || 'Cliente Zawaj',
      inicial: d.nome.charAt(0),
      cor: DEP_CORES[i % DEP_CORES.length],
      msgs: d.msgs.map((t, j) => ({ t: t, raio: j === 0 ? '0 10px 10px 10px' : '10px' }))
    }));

    /* ---------- modelos (seção de modelos e tecidos) ---------- */
    const modeloCards = MODELOS.map((m) => ({
      label: m.label,
      desc: m.desc,
      img: m.img,
      imgStyle: m.png ? 'object-fit:contain; padding:14px; box-sizing:border-box; background:radial-gradient(circle at 50% 45%, #4A4A5C 0%, #1C1C24 75%);' : 'object-fit:cover;',
      tecnicas: m.tecnicas.map((t) => TECNICAS[t].label).join(', ')
    }));
    const goNatal = (e) => { set({ cat: 'natal' }); goAut(e); };
    const noop = () => {};

    /* ================= BANNER ROTATIVO =================
       Imagens provisórias. Para trocar: desk = 1920x800, mob = 1080x1350 (JPG). */
    const SLIDES = [
      {
        eyebrow: 'Personalizados · Equipes e esportes',
        tipos: ['Rash guards', 'Camisas em poliamida', 'Camisas em algodão'],
        title: 'Vista o seu time.',
        text: 'Camisas e regatas para jiu-jitsu, crossfit, corrida, beach tennis, boxe e muito mais. Silk, DTF ou sublimação, a partir de 1 peça.',
        cta: 'Montar meu pedido', href: '#personalizados', go: goPers,
        cta2: 'Ver produções', href2: '#producoes', go2: goProd,
        desk: 'img/100c551402792e6824f8fd9f4f8dc39e.jpg', mob: 'img/a306ab00f71fc1ba7b8929d9d1daacd1.jpg'
      },
      {
        eyebrow: 'Personalizados · Empresas e eventos',
        tipos: ['Gola polo', 'Camisas em algodão', 'Camisas em poliéster'],
        title: 'A sua marca no uniforme.',
        text: 'Uniformes para empresas, equipes e eventos, em silk, DTF ou sublimação total. A partir de 1 peça.',
        cta: 'Pedir orçamento', href: waUrl('Olá, Zawaj! Quero um orçamento de uniformes para a minha empresa.'), go: noop,
        cta2: 'Ver produções', href2: '#producoes', go2: goProdCat('empresa'),
        desk: 'img/69ca5c1ea75ce6fea58bb478ef827e3e.jpg', mob: 'img/cb38a2765d6d5830487f00880a82bf9f.jpg'
      },
      {
        eyebrow: 'Coleção Zawaj · Marca própria',
        tipos: ['Dia dos Pais', 'Gospel', 'Infantil', 'Linha Zawaj'],
        title: 'Uma estampa para cada momento.',
        text: 'Dia dos Pais, linha gospel, infantil, treino e a marca Zawaj. Estampas próprias, prontas para você escolher o tamanho e finalizar pelo WhatsApp.',
        cta: 'Ver coleção', href: '#colecao', go: goAut,
        cta2: 'Chamar no WhatsApp', href2: waLink, go2: noop,
        desk: 'img/d2d9b7315997ace1f4480c96712579e9.jpg', mob: 'img/7371938b342cda3ca9f83d3276fbfdbe.jpg'
      }
    ];
    const nSl = SLIDES.length;
    const slide = (((s.slide || 0) % nSl) + nSl) % nSl;
    const goSlide = (i) => { this._heroT = Date.now(); set({ slide: ((i % nSl) + nSl) % nSl }); };
    if (!this._heroTimer && typeof window !== 'undefined') {
      this._heroT = Date.now();
      this._heroTimer = setInterval(() => {
        try {
          const c = this.S();
          if (c.heroStopped || this._heroHover || c.viewer3d) return;
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          if (Date.now() - (this._heroT || 0) < 6000) return;
          this._heroT = Date.now();
          this.setState({ slide: ((c.slide || 0) + 1) % nSl });
        } catch (e) { /* nada */ }
      }, 500);
      setTimeout(() => { const t = findTrack(); if (t) this.prodSync(t); }, 400);
    }
    const slides = SLIDES.map((x, i) => Object.assign({}, x, {
      pos: (i + 1) + ' de ' + nSl,
      tipos: (x.tipos || []).map((t) => ({ label: t })),
      isFirst: i === 0,
      notFirst: i !== 0,
      hidden: i !== slide,
      opacity: i === slide ? '1' : '0',
      vis: i === slide ? 'visible' : 'hidden',
      zi: i === slide ? '1' : '0',
      tab: i === slide ? '0' : '-1',
      copyStyle: i === slide ? 'opacity:1; transform:none; transition:opacity 0.45s ease 0.45s, transform 0.45s ease 0.45s;' : 'opacity:0; transform:translateY(10px); transition:opacity 0.15s ease, transform 0.15s ease;'
    }));
    const heroDots = SLIDES.map((x, i) => ({
      label: 'Ir para o destaque ' + (i + 1),
      current: i === slide,
      style: i === slide ? 'width:28px; background:#A78BFA;' : 'width:10px; background:rgba(241,242,245,0.45);',
      pick: () => goSlide(i)
    }));

    /* ---------- linhas da coleção (blocos) ---------- */
    const TILE_BG = {
      jiujitsu: 'linear-gradient(140deg, #1E3A8A 0%, #111827 100%)',
      fitness: 'linear-gradient(140deg, #047857 0%, #0F1F1A 100%)',
      zawaj: 'linear-gradient(140deg, #7C3AED 0%, #1E1838 100%)',
      diadospais: 'linear-gradient(140deg, #92400E 0%, #1F150C 100%)',
      natal: 'linear-gradient(140deg, #B91C1C 0%, #2A0E0E 100%)',
      religiosas: 'linear-gradient(140deg, #4338CA 0%, #16153A 100%)',
      infantil: 'linear-gradient(140deg, #DB2777 0%, #2A0F1E 100%)'
    };
    const catTiles = CATS.filter((c) => c.id !== 'todas').map((c) => {
      const n = catCount(c.id);
      const on = s.cat === c.id;
      return {
        label: c.label,
        sub: n > 0 ? n + (n === 1 ? ' produto' : ' produtos') : 'Em breve',
        selected: on,
        style: 'background:' + (TILE_BG[c.id] || '#17171E') + ';' + (on ? 'border:2px solid #C4B5FD; box-shadow:0 0 0 3px rgba(167,139,250,0.35);' : 'border:2px solid #2A2A34;'),
        pick: () => set({ cat: c.id, catOpen: true })
      };
    });

    const canFlip = !!vBack;
    /* girar a camisa: toque, arraste para o lado ou botão */
    const isBackNow = Math.abs(Math.round((s.spin || 0) / 180)) % 2 === 1;
    const spinBy = (dir) => set({ spin: (this.S().spin || 0) + dir * 180 });
    /* setas: frente -> costas -> próxima camisa (e o caminho inverso) */
    const vStep = (dir) => {
      const back = Math.abs(Math.round((this.S().spin || 0) / 180)) % 2 === 1;
      if (dir > 0 && canFlip && !back) { spinBy(1); return; }
      if (dir < 0 && canFlip && back) { spinBy(-1); return; }
      vGo(dir, dir < 0);
    };
    const stageDown = (e) => { this._px = e.clientX; this._py = e.clientY; };
    const stageLeave = (e) => { this._px = null; untilt(e); };
    const stageUp = (e) => {
      untilt(e);
      if (this._px == null) return;
      const dx = e.clientX - this._px;
      const dy = e.clientY - this._py;
      this._px = null;
      if (!canFlip) return;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) vStep(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) spinBy(1);
    };

    return {
      waLink,
      orderWaLink,
      goTop,
      goProd,
      goPers,
      goAut,
      goCart,
      goDuv,
      goComo,
      qNome: s.qNome,
      qData: s.qData,
      qQtd: s.qQtd,
      setQNome: (e) => set({ qNome: e.target.value }),
      setQData: (e) => set({ qData: e.target.value }),
      setQQtd: (e) => set({ qQtd: String(e.target.value).replace(/[^0-9]/g, '').slice(0, 5) }),
      quickWaHref,
      publicos,
      modeloCards,
      depoimentos,

      slides,
      heroDots,
      heroPrev: () => goSlide(slide - 1),
      heroNext: () => goSlide(slide + 1),
      heroToggle: () => set({ heroStopped: !this.S().heroStopped }),
      heroToggleLabel: s.heroStopped ? 'Continuar a troca automática' : 'Pausar a troca automática',
      heroPlaying: !s.heroStopped,
      heroStopped: !!s.heroStopped,
      heroEnter: () => { this._heroHover = true; },
      heroLeave: () => { this._heroHover = false; this._heroT = Date.now(); },
      heroTouchStart: (e) => {
        const t = e.touches && e.touches[0];
        this._tx = t ? t.clientX : null;
        this._ty = t ? t.clientY : null;
        this._heroHover = true;
      },
      heroTouchEnd: (e) => {
        this._heroHover = false;
        const t = e.changedTouches && e.changedTouches[0];
        if (this._tx == null || !t) return;
        const dx = t.clientX - this._tx;
        const dy = t.clientY - this._ty;
        this._tx = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goSlide(this.S().slide + (dx < 0 ? 1 : -1));
        else this._heroT = Date.now();
      },

      prodCatOptions,
      producoes,
      noProducoes: nProd === 0,
      prodCounter: nProd > 0 ? (prodIdx + 1) + ' de ' + nProd : '',
      prodAtStart: !!s.prodAtStart,
      prodAtEnd: !!s.prodAtEnd,
      prodPrevStyle: s.prodAtStart ? 'opacity:0.35; cursor:default;' : 'opacity:1; cursor:pointer;',
      prodNextStyle: s.prodAtEnd ? 'opacity:0.35; cursor:default;' : 'opacity:1; cursor:pointer;',
      prodPrev: () => prodStep(-1),
      prodNext: () => prodStep(1),
      prodScroll: (e) => this.prodSync(e.currentTarget),

      viewerOpen: !!v3,
      viewerTitle: v3 ? v3.cliente : '',
      viewerCat: v3 ? prodCatLabel(v3.cat) : '',
      viewerCount: v3 ? (vIdx + 1) + ' de ' + vIds.length : '',
      viewerDesc: v3 ? v3.desc : '',
      viewerDetails: vDetails,
      viewerHasDetails: vDetails.length > 0,
      viewerWaHref: v3 ? waUrl('Olá, Zawaj! Vi no site a produção feita para ' + v3.cliente + ' e quero uma camisa parecida para o meu projeto.') : '',
      viewerFront: vFront,
      viewerBack: vBack,
      viewerHasBack: !!vBack,
      viewerAltFront: v3 ? 'Frente da camisa ' + v3.cliente : '',
      viewerAltBack: v3 ? 'Costas da camisa ' + v3.cliente : '',
      viewerMulti: vIds.length > 1 || canFlip,
      viewerPrev: () => vStep(-1),
      viewerNext: () => vStep(1),
      viewerKey,
      viewerAnim: s.vAnim || '',
      flipTransform: 'rotateY(' + (s.spin || 0) + 'deg)',
      flipLabel: isBackNow ? 'Ver a frente da camisa' : 'Ver as costas da camisa',
      flipShort: isBackNow ? 'Frente' : 'Costas',
      flip: () => spinBy(1),
      stageDown,
      stageUp,
      stageLeave,
      stageCursor: canFlip ? 'pointer' : 'default',
      viewerHint: canFlip ? 'Use as setas ‹ › para ver a frente, as costas e as outras camisas. Tocar na camisa também vira.' : 'Use as setas ‹ › nas laterais para ver outros clientes.',
      close3d,
      tilt,
      untilt,

      stepNumber: idx + 1,
      stepTotal: stepList.length,
      progressPct: ((idx + 1) / stepList.length * 100) + '%',
      stepTitle: TITLES[cur],
      isModelo: cur === 'modelo',
      isEstampa: cur === 'estampa',
      isQtd: cur === 'qtd',
      isFinal: cur === 'final',
      showAside: cur !== 'final',
      modeloOptions,
      showTipoChoice: !!modelo && modelo.allowLisa,
      tipoOptions,
      showSublimadaNote: !!modelo && !modelo.allowLisa,
      isEstampada: estampada,
      showTecnica: estampada && !!modelo && modelo.tecnicas.length > 1,
      tecnicaOptions,
      isSilk: estampada && s.tecnica === 'silk',
      coresOptions,
      posOptions,
      arteOptions,
      qtyInput: s.qtyInput,
      qtyPresets,
      tierText,
      cidade: s.cidade,
      nome: s.nome,
      setQty: (e) => set({ qtyInput: String(e.target.value).replace(/[^0-9]/g, '').slice(0, 4) }),
      qtyMinus: () => set({ qtyInput: String(Math.max(1, qty - 1)) }),
      minQty,
      qtyPlus: () => set({ qtyInput: String(Math.min(5000, qty + 1)) }),
      setCidade: (e) => set({ cidade: e.target.value }),
      setNome: (e) => set({ nome: e.target.value }),
      showBack: idx > 0,
      showNext: idx < last,
      goBack: () => set({ step: Math.max(0, idx - 1) }),
      goNext: () => { if (ok) set({ step: Math.min(last, idx + 1) }); },
      nextDisabled: !ok,
      nextStyle: ok ? 'cursor:pointer; opacity:1;' : 'cursor:not-allowed; opacity:0.45;',
      rows,
      hasEstimate,
      noEstimate: !hasEstimate,
      estimate,
      perPiece,
      hasTierHint: hasEstimate && tierHint !== '',
      tierHint,
      emptyText,
      footNote,

      catTiles,
      catShowing: s.cat === 'todas' ? 'Mostrando todas as linhas' : 'Mostrando: ' + catLabelOf(s.cat),
      catFiltered: s.cat !== 'todas',
      pickAllCats: () => set({ cat: 'todas' }),
      catOpen: !!s.catOpen,
      catArte: s.cat === 'fitness',
      catPromo: s.cat === 'fitness' || (s.cat === 'todas' && PRODUTOS.some((x) => x.promo)),
      promoShow: promoQty > 0 || cart.length === 0,
      promoMsg: promoMsg,
      promoStyle: promoAtiva ? 'background:rgba(37,211,102,0.14); border:1px solid #25D366; color:#BBF7D0;' : 'background:rgba(124,58,237,0.16); border:1px solid #7C3AED; color:#DDD6FE;',
      catOptions: catOptions,
      catTitle: s.cat === 'todas' ? 'Coleção Zawaj' : catLabelOf(s.cat),
      catCountText: (shown.length === 0 ? 'Em breve' : shown.length + (shown.length === 1 ? ' produto' : ' produtos')) + ' · Coleção Zawaj',
      goCartFromCat: goCartFromCat, closeCat: closeCat, catKey: catKey,
      produtos,
      hasProducts: shown.length > 0,
      noProducts: shown.length === 0,
      emptyCatTitle,
      avisoWaHref,
      mostrarFrete,
      regiaoOptions,
      cartRows,
      cartEmpty: cartCount === 0,
      cartHasItems: cartCount > 0,
      cartCountLabel: cartCount > 0 ? '(' + cartCount + ')' : '',
      subtotalText: money(subtotal),
      cartHasFrete,
      freteRegiaoLabel: freteSel ? freteSel.label : '',
      cepInput: s.cepInput || '',
      setCep: (e) => { const d = String(e.target.value).replace(/\D/g, '').slice(0, 8); set({ cepInput: fmtCep(d), cepErr: '' }); },
      cepKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); calcFrete(); } },
      calcFrete: calcFrete,
      cepBtnLabel: s.cepLoading ? 'Buscando…' : 'Calcular',
      cepHasErr: !!s.cepErr, cepErr: s.cepErr || '',
      cepHasPlace: !!cepInfo, cepPlace: cepPlace,
      hasFreteOpts: freteOpts.length > 0, freteOpts: freteOpts,
      freteAviso: 'Valores estimados, a partir do nosso endereço em Fortaleza (CEP 60824-230).',
      freteText: (freteSel && freteSel.pre ? freteSel.pre : '') + money(freteVal),
      totalLabel: cartHasFrete ? 'Total' : 'Total (sem frete)',
      totalText: money(cartTotal),
      cartNote,
      cartWaHref,
      ...payVals,
      clearCart: () => set({ cart: [] })
    };
  }
}

var BOOL = { disabled: 1, checked: 1, open: 1, hidden: 1, selected: 1, required: 1, readonly: 1, multiple: 1 };
function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function look(path, sc) {
  var ks = path.split('.'), v;
  for (var i = sc.length - 1; i >= 0; i--) { if (Object.prototype.hasOwnProperty.call(sc[i], ks[0])) { v = sc[i][ks[0]]; break; } }
  for (var j = 1; j < ks.length && v != null; j++) v = v[ks[j]];
  return v;
}
function str(p, sc) { var o = ''; for (var i = 0; i < p.length; i++) { var x = p[i]; if (typeof x === 'string') o += x; else { var v = look(x.h, sc); if (v != null && v !== false) o += v; } } return o; }
function kids(n, sc) { var o = ''; for (var i = 0; i < n.c.length; i++) o += node(n.c[i], sc); return o; }
function node(n, sc) {
  if (n.t === 'text') { var o = ''; for (var i = 0; i < n.p.length; i++) { var x = n.p[i]; if (typeof x === 'string') o += x; else { var v = look(x.h, sc); if (v != null && v !== false) o += esc(v); } } return o; }
  if (n.tag === 'sc-if') { var c = n.a.filter(function (a) { return a[0] === 'value'; })[0]; var v = c && c[1].length === 1 && typeof c[1][0] !== 'string' ? look(c[1][0].h, sc) : (c ? str(c[1], sc) : ''); return (v && v !== 'false') ? kids(n, sc) : ''; }
  if (n.tag === 'sc-for') {
    var l = n.a.filter(function (a) { return a[0] === 'list'; })[0], as = n.a.filter(function (a) { return a[0] === 'as'; })[0];
    var list = look(l[1][0].h, sc) || [], name = as ? as[1][0] : 'item', o2 = '';
    for (var k = 0; k < list.length; k++) { var f = {}; f[name] = list[k]; o2 += kids(n, sc.concat([f])); }
    return o2;
  }
  var h = '<' + n.tag, ev = [];
  for (var i2 = 0; i2 < n.a.length; i2++) {
    var an = n.a[i2][0], av = n.a[i2][1];
    if (/^on[A-Z]/.test(an)) { var fn = av && av.length === 1 && typeof av[0] !== 'string' ? look(av[0].h, sc) : null; if (typeof fn === 'function') { H.push(fn); ev.push(an.slice(2).toLowerCase() + ':' + (H.length - 1)); } continue; }
    if (av === null) { h += ' ' + an; continue; }
    if (BOOL[an.toLowerCase()]) { var bv = av.length === 1 && typeof av[0] !== 'string' ? look(av[0].h, sc) : str(av, sc); if (bv && bv !== 'false') h += ' ' + an; continue; }
    if (av.length === 1 && typeof av[0] !== 'string') { var vv = look(av[0].h, sc); if (vv == null) continue; h += ' ' + an + '="' + esc(vv) + '"'; continue; }
    h += ' ' + an + '="' + esc(str(av, sc)) + '"';
  }
  if (ev.length) h += ' data-zjh="' + ev.join(' ') + '"';
  h += '>';
  if (n.tag === 'img' || n.tag === 'input' || n.tag === 'link' || n.tag === 'br' || n.tag === 'hr' || n.tag === 'meta') return h;
  return h + kids(n, sc) + '</' + n.tag + '>';
}
var PASSIVE = { touchstart: 1, touchmove: 1, scroll: 1 };
function dispatch(e) { var m = this.__zjh; if (m && m[e.type]) m[e.type](e); }
function bind(rootEl) {
  var els = rootEl.querySelectorAll('[data-zjh]');
  for (var i = 0; i < els.length; i++) {
    var el = els[i], map = {}, ps = el.getAttribute('data-zjh').split(' ');
    el.__zjt = el.__zjt || {};
    for (var j = 0; j < ps.length; j++) {
      var kv = ps[j].split(':'); map[kv[0]] = H[+kv[1]];
      if (!el.__zjt[kv[0]]) { el.__zjt[kv[0]] = 1; el.addEventListener(kv[0], dispatch, PASSIVE[kv[0]] ? { passive: true } : false); }
    }
    el.__zjh = map;
  }
}
function render() {
  var rootEl = document.getElementById('zj-root');
  H = [];
  var vals = comp.renderVals();
  var html = kids(TPL, [vals]);
  morphdom(rootEl, '<div id="zj-root">' + html + '</div>', {
    onBeforeElUpdated: function (from, to) {
      if (from.tagName === 'DETAILS' && from.open) to.setAttribute('open', '');
      if (from.isEqualNode && from.isEqualNode(to)) return false;
      return true;
    }
  });
  bind(rootEl);
}
function start() { comp = new Component(); comp.props = PROPS; comp.state = {}; render(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
