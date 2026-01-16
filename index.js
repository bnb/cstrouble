const { spawnSync }  = require('node:child_process')
// you can uncomment this if you don't want to set up ffmpeg on your machine, just make sure you npm install and replace 'ffmpeg' in the console.log and spawn comand
// const ffmpegPath = require('@ffmpeg-installer/ffmpeg').path

async function cropWithFfmpeg () {
	return new Promise((resolve, reject) => {
		const ffmpegArgs = [
			'-i', 
			'"ScreenRecording_01-15-2026 11-02-15_1.MP4"', // input filename
			'-vf', 
			`"crop=1206:1206:234:0"`, // points to crop, piped in from device information
			`${Date.now()}.mp4` // make a unique filename
		]

		// output the command so we can independnetly test it
		console.log('ffmpeg', ...ffmpegArgs)

		// spawn the command with Node.js, this won't work
		const ffmpeg = spawnSync('ffmpeg', ffmpegArgs)

		if(ffmpeg.error) {
			reject(ffmpeg.error)
			return
		}

		if (ffmpeg.status === 0) {
			resolve()
		} else {
			const err = ffmpeg.stderr.toString() || `Exit code ${ffmpeg.status}`
			reject(new Error(err))
		}
	})
}

cropWithFfmpeg()