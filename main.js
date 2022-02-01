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

app.get('/simsimi', (req, res) => {
	switch (req.query.type) {
		case 'question':
			answer(req, res)
			break;
		case 'teach':
			break;
		
		default:
			res.send('{"error": "Please enter type (question, teach!}');
	}
})

function answer(req, res){
	let qu = req.query.qu.toLowerCase();
	if(!qu) return res.send('{"error": "Please enter question!}');
	
	let ansA = [];
	
	for (let map in dataSim){
		if(dataSim[map].Questions.toLowerCase() == qu)
			ansA.push(map)
		else if(dataSim[map].Questions.toLowerCase().indexOf(qu) != -1)
			ansA.push(map)
		else if(qu.indexOf(dataSim[map].Questions.toLowerCase()) != -1)
			ansA.push(map);
	}
	let abc = "www.fb.me/hdannnnn"
	let nb = ansA.length != 0 ? ansA[random.int(0, ansA.length-1)]:-1;
	
    let rt;
	
	if(nb != -1){
		let as = dataSim[nb].Answers;

		
		rt = {
			msg: as,
			id: dataSim[nb].ID,
      contact: abc
	
		};
	} else {
		let time = new Date();
		rt = {
			Answer: "Sim hong hỉu gì hết trơn ă, dạy Sim với >~<",
			ID: -1,
			Type: "Data not found!",
			Time: time
		}
	}
	
	res.send(JSON.stringify(rt));
}

app.use(function(req, res) {
    res.status(404).send("404 - Not found")
})
