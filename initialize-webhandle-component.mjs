import Dector from "./index.mjs"

export default async function setupUserAgentDetection(webhandle) {
	let manager = {}
	webhandle.routers.preParmParse.use((req, res, next) => {
		let detector = new Dector(req.get('User-Agent'))
		req.agentInfo = detector
		next()
	})

	return manager
}