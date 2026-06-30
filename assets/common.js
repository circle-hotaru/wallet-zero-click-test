function getTargetUrl() {
  var params = new URLSearchParams(location.search)
  return params.get('target') || 'metamask://dapp/https://app.uniswap.org'
}

function getHttpTarget() {
  var params = new URLSearchParams(location.search)
  return params.get('httpTarget') || 'https://app.uniswap.org'
}

function log(message) {
  var el = document.getElementById('log')
  if (el) el.textContent += '[' + new Date().toLocaleTimeString() + '] ' + message + '\n'
}

function openTarget() {
  var target = getTargetUrl()
  log('location.href = ' + target)
  location.href = target
}

function setTargetLinkText() {
  var target = getTargetUrl()
  var nodes = document.querySelectorAll('[data-target-url]')
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = target
}

window.addEventListener('DOMContentLoaded', setTargetLinkText)
