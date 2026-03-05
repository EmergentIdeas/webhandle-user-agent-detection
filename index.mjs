import browserExpressions from "./browser-expressions.mjs"
import mobileExpressions from "./mobile-expressions.mjs"

export default class Detector {
	constructor(userAgentString) {
		this.userAgentString = userAgentString || ''
	}
	
	get browser() {
		if(!this.storedBrowser) {
			this.storedBrowser = this.whichMatches(browserExpressions)
		}
		return this.storedBrowser
	}

	get mobile() {
		if(Object.hasOwn(this, 'storedMobile') == false) {
			this.storedMobile = !! this.whichMatches(mobileExpressions) 
		}
		return this.storedMobile
	}

	whichMatches(expressions) {
		for(let expression of expressions) {
			let [name, exp] = expression
			if(exp.test(this.userAgentString)) {
				return name
			}
		}
	}
}