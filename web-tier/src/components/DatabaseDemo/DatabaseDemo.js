
    import React, {Component} from 'react';
    import './DatabaseDemo.css';

    class DatabaseDemo extends Component {
     
        constructor(props) {
            super(props) //since we are extending class Table so we have to use super in order to override Component class constructor
            this.handleTextChange = this.handleTextChange.bind(this);
            this.handleButtonClick = this.handleButtonClick.bind(this);
            this.handleButtonClickDel = this.handleButtonClickDel.bind(this);
            this.state = { 
               transactions: [],
               text_amt: "",
               text_desc:""
            }
         }

         componentDidMount() {
            this.populateData();
          }

        populateData(){
            this.fetch_retry('/api/transaction',3)
            .then(res => res.json())
            .then((data) => {
              this.setState({ transactions : data.result });
              console.log("state set");
              console.log(this.state.transactions);
            })
            .catch(console.log);
        }  

        async fetch_retry(url, n){
            try {
                return await fetch(url)
            } catch(err) {
                if (n === 1) throw err;
                await new Promise(resolve => setTimeout(resolve, 1000)); 
                return await this.fetch_retry(url, n - 1);
            }
        };


          renderTableData() {
            return this.state.transactions.map((transaction, index) => {
               const { id, amount, description} = transaction //destructuring
               return (
                  <tr key={id}>
                     <td>{id}</td>
                     <td>{amount}</td>
                     <td>{description}</td>
                  </tr>
               )
            })
         }

        handleButtonClickDel(){
           const requestOptions = {
               method: 'DELETE'
           }
           fetch('/api/transaction', requestOptions)
           .then(response => response.json())
           .then(data => this.populateData())

           this.setState({text_amt : "", text_desc:"",transaction:[]});

        }

         handleButtonClick(){
             console.log(this.state.text_amt);
             console.log(this.state.text_desc);
            const requestOptions = {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({"amount":this.state.text_amt, "desc" :this.state.text_desc})
            }
            
            fetch('/api/transaction', requestOptions)
            .then(response => response.json())
            .then(data => this.populateData())
            
            this.setState({text_amt : "", text_desc:""});

         }

         handleTextChange(e){
            this.setState({[e.target.name]:e.target.value})
         }


        render () {
        return (
                        <main className="db-page">
                            <section className="db-page__header">
                                <p className="db-page__eyebrow">Aurora + App Tier API</p>
                                <h1 className="db-page__title">Aurora Database Demo</h1>
                                <p className="db-page__subtitle">Create and review transactions flowing through your 3-tier architecture.</p>
                            </section>

                            <section className="db-page__panel db-page__panel--form">
                                <div className="db-page__inputs">
                                    <div className="db-page__field">
                                        <label htmlFor="amount">Amount</label>
                                        <input
                                            id="amount"
                                            type="text"
                                            name="text_amt"
                                            placeholder="e.g. 500"
                                            value={this.state.text_amt}
                                            onChange={this.handleTextChange}
                                        />
                                    </div>
                                    <div className="db-page__field">
                                        <label htmlFor="description">Description</label>
                                        <input
                                            id="description"
                                            type="text"
                                            name="text_desc"
                                            placeholder="Transaction notes"
                                            value={this.state.text_desc}
                                            onChange={this.handleTextChange}
                                        />
                                    </div>
                                </div>

                                <div className="db-page__actions">
                                    <button type="button" className="db-page__btn db-page__btn--add" onClick={this.handleButtonClick}>Add Transaction</button>
                                    <button type="button" className="db-page__btn db-page__btn--delete" onClick={this.handleButtonClickDel}>Delete All</button>
                                </div>
                            </section>

                            <section className="db-page__panel db-page__panel--table">
                                <div className="db-page__table-wrap">
                                    <table className="db-page__table">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Amount</th>
                                                <th>Description</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.renderTableData()}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </main>

        );
      }
    }

    export default DatabaseDemo;