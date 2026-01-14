const express = require("express")
const mysql = require("mysql2")
const app = express()
const port = 3000

app.use(express.json())

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "assignment6"
})

connection.connect((err) => {

    if (err) {
        console.log(err);

    } else {
        console.log("database connected");

    }

})
 

// Q2 )

// ALTER TABLE Products
// ADD COLUMN Category VARCHAR(255);

// Q3)

// ALTER TABLE Products
// DROP COLUMN Category VARCHAR(255);


// Q4)

// ALTER TABLE Suppliers
// MODIFY COLUMN ContactNumber VARCHAR(15);

// Q5)

// ALTER TABLE Products
// MODIFY COLUMN ProductName VARCHAR(255) NOT NULL;

// Q6)

app.post('/auth/add' ,(req , res)=>{

    let {SupplierName , ContactNumber} = req.body

    connection.query(`INSERT INTO Suppliers (SupplierName ,ContactNumber ) VALUES ('${SupplierName}' , '${ContactNumber}')` , (err , result)=>{
        
    if (err) {
        console.log(err);

    } 
    if(result.affectedRows > 0){
        res.json({message : "add successfully"})
    }else{
        res.status(500).json({message: " add failed"})
    }

    })
})

// Q6 (b)

app.post('/auth/insert' ,(req , res)=>{

    let {ProductName , Price , StockQuantity , SupplierID} = req.body

    connection.query(`INSERT INTO Products (ProductName ,Price , StockQuantity , SupplierID ) VALUES ('${ProductName}' , '${Price}' ,'${StockQuantity}' , '${SupplierID}')` , (err , result)=>{
        
    if (err) {
        console.log(err);

    } 
    if(result.affectedRows > 0){
        res.json({message : "add successfully"})
    }else{
        res.status(500).json({message: " add failed"})
    }

    })
})

// Q6 (c)

app.post('/auth/add_c' ,(req , res)=>{

    let {ProductID , QuantitySold ,SaleDate } = req.body

    connection.query(`INSERT INTO Sales (ProductID ,QuantitySold , SaleDate ) VALUES ('${ProductID}' , '${QuantitySold}' ,'${SaleDate}' )` , (err , result)=>{
        
    if (err) {
        console.log(err);

    } 
    if(result.affectedRows > 0){
        res.json({message : "add successfully"})
    }else{
        res.status(500).json({message: " add failed"})
    }

    })
})

// Q7)

app.patch('/Products/update-products/:ProductID' , (req , res)=>{
    let {ProductID} = req.params
    let {Price} = req.body

    connection.query(`UPDATE Products SET Price = '${Price}' WHERE ProductID = ${ProductID}` , (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    } else {
        if(result.affectedRows > 0){
        res.json({message : "updated successfully"})
    }else{
        res.json({message: " updated failed"})
    }}
    

    })})

    // Q 8)

app.delete('/Products/delete-products/:ProductID' , (req , res)=>{
    let {ProductID} = req.params

    connection.query(`DELETE FROM Products WHERE ProductID = ${ProductID}` , (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    } else {
        if(result.affectedRows > 0){
        res.json({message : "deleted successfully"})
    }else{
        res.json({message: " deleted failed"})
    }}
    

    })})   
    
    // Q 9)

app.get('/Products/quantity' , (req , res)=>{

    connection.query(`SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
FROM Sales s
INNER JOIN Products p ON s.ProductID = p.ProductID
GROUP BY p.ProductName;
`, (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    } else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " not found" , result})
        }
       
    }
    

    })})  


    // Q 10 )

    app.get('/Products/get-products' , (req , res)=>{

    connection.query(`SELECT * FROM Products WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products) ` , (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    }  else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " not found" , result})
        }
       
    }
    
    

    })})   
    

    // Q11)
app.get('/Suppliers/get-all-suppliers' , (req , res)=>{

    connection.query(`SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`, (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    }  else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " not found" , result})
        }
       
    }
    
    

    })})   

    

    //Q 12)

    app.get('/Products/get-all-products' , (req , res)=>{

    connection.query(`SELECT p.* FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID WHERE s.ProductID IS NULL`, (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    }  else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " not found" , result})
        }
       
    }
    
    

    })})   

    // Q13)

    app.get('/Sales/get-sales' , (req , res)=>{

    connection.query(`SELECT s.*, p.ProductName
     FROM Sales s
     INNER JOIN Products p ON s.ProductID = p.ProductID`, (err , result)=>{

       if (err) {
        console.log(err);
        res.json({message : "internal server error"})
        return

    }  else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " not found" , result})
        }
       
    }
    
    

    })})   


    // Q 14)

// const connected = mysql.createConnection({
//   host: 'localhost',
//   user: 'store_manager',
//   password: '1234',        
//   database: 'assignment6',
// });

// connected.connect(err => {
//   if (err) {
//     console.error('DB Connection Error:', err);
//   } else {
//     console.log('Connected to MySQL as store_manager ');
//   }
// });





// CREATE USER 'store_manager'@'localhost' IDENTIFIED BY '1234';

////// premission on (SELECT, INSERT, UPDATE )

// GRANT SELECT, INSERT, UPDATE ON *.* TO 'store_manager'@'localhost';

// FLUSH PRIVILEGES;


// REVOKE UPDATE ON *.* FROM 'store_manager'@'localhost';
// FLUSH PRIVILEGES;


// GRANT DELETE ON assignment6.Sales TO 'store_manager'@'localhost';
// FLUSH PRIVILEGES;


app.get('/select-products', (req, res) => {
  connection.query('SELECT * FROM Products', (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: 'Internal server error' });
      return;
    }
  else {

        if(result.length > 0){

                    res.json({message: " successfully" , result})

        }else{

            res.json({message: " error" , result})
        }
       
    }  });
});


app.post('/insert-product' ,(req , res)=>{

    let {ProductName , Price , StockQuantity , SupplierID} = req.body

    connection.query(`INSERT INTO Products (ProductName ,Price , StockQuantity , SupplierID ) VALUES ('${ProductName}' , '${Price}' ,'${StockQuantity}' , '${SupplierID}')` , (err , result)=>{
        
    if (err) {
        console.log(err);

    } 
    if(result.affectedRows > 0){
        res.json({message : "add successfully"})
    }else{
        res.status(500).json({message: " add failed"})
    }

    })
})


app.patch('/update-products/:id' , (req , res)=>{
    let {id} = req.params
    let {ProductName , Price , StockQuantity} = req.body

    connection.query(`UPDATE Products SET ProductName = '${ProductName}', Price = '${Price}' , StockQuantity = '${StockQuantity} WHERE ProductID = ${id}` , (err , result)=>{

       if (err) {
      console.error(err);
      res.status(500).json({ message: 'No Permission ' });
      return
    } else {
        if(result.affectedRows > 0){
        res.json({message : "updated successfully"})
    }else{
        res.json({message: " updated failed"})
    }}

    })})




    app.delete('/delete-sales/:id' , (req , res)=>{
    let {id} = req.params

    connection.query(`DELETE FROM Sales WHERE ProductID = ${id}` , (err , result)=>{

       if (err) {
      console.error(err);
      res.json({ message: 'No Permission' });
      return;
    } else {
        if(result.affectedRows > 0){
        res.json({message : "deleted successfully"})
    }else{
        res.json({message: " deleted failed"})
    }}

    })})   
    


app.listen(port, () => console.log(`example app listening at http://localhost:3000`)
)


