# @webhandle/user-agent-detection

Detects browser and whether the browser is mobile

## Install

```sh
npm install @webhandle/user-agent-detection
```

## Setup with Webhandle

```js
import setupUserAgentDetection from "@webhandle/user-agent-detection/initialize-webhandle-component.mjs"
await setupUserAgentDetection(webhandle)
```


## Usage 

```js
// the name of the browser
// 'firefox', 'opera', 'edge', 'ie', 'safari', 'chrome', 'bb10', 'android', 'ios', 'yandexbrowser', 'crios' 
req.agentInfo.browser

// a boolean on whether the browser is mobile
req.agentInfo.mobile
```