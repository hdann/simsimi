const express = require('express');
const app = express();

const fs = require('fs');
const path = require('path');

const random = require('random');

//Load data
var dataSim = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "simsimi.json")));

//Start server
const host = '0.0.0.0';
const port = process.env.PORT || 80;

var server = app.listen(port, host, function() {
    var host = server.address().address
    var port = server.address().port
    console.log("Node.js API app listening at http://%s:%s", host, port)
})

app.use(function(req, res) {
    res.status(404).send("404 - Not found")
})

app.get('/simsimi', (req, res) => {
	switch (req.query.type) {
		case 'question':
			answer(req, res)
			break;
		
		default:
			res.send('{"error": "Please enter type (question, teach(no code))!}');
	}
})

function answer(req, res){
	let qu = req.query.qu;
	if(!qu) return res.send('{"error": "Please enter question!}');
	
	if(dataSim.indexOf({Questions: qu}) != -1){
		let nb = dataSim.indexOf({Questions: qu});
		
		let as = typeof dataSim[nb].Answers == "string" ? dataSim[nb].Answers:dataSim[nb].Answers[random.int(0, dataSim[nb].Answers.length-1)]
		
		let rt = {
			Answer: as,
			ID: dataSim[nb].ID,
			Type: dataSim[nb].Type,
			Time: dataSim[nb].Time
		};
	} else {
		let time = new Date();
		let rt = {
			Answer: "Sim hong hỉu gì hết trơn ă, dạy Sim với >~<",
			ID: -1,
			Type: "Data not found!",
			Time: time
		}
	}
	
	res.send(JSON.stringify(rt));
}