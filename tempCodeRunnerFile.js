
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));