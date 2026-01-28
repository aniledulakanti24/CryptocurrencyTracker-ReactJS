// Write your JS code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import CryptocurrencyItem from '../CryptocurrencyItem'

import './index.css'

class CryptocurrenciesList extends Component {
  state = {
    currencyList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCurrencyData()
  }

  getCurrencyData = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()
    const formattedData = data.map(eachItem => ({
      id: eachItem.id,
      currencyLogo: eachItem.currency_logo,
      currencyName: eachItem.currency_name,
      euroValue: eachItem.euro_value,
      usdValue: eachItem.usd_value,
    }))
    this.setState({currencyList: formattedData, isLoading: false})
  }

  render() {
    const {currencyList, isLoading} = this.state

    return isLoading ? (
      <div data-testid="loader" className="loading-center">
        <Loader type="Rings" color="#ffffff" height={80} width={80} />
      </div>
    ) : (
      <div className="cryptocurrenciesList-container">
        <h1 className="cryptocurrenciesList-heading">Cryptocurrency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
          className="cryptocurrency-image"
        />
        <ul className="currency-table">
          <li className="table-header">
            <p className="table-header-cell coin-type-column">Coin Type</p>
            <p className="table-header-cell usd-column">USD</p>
            <p className="table-header-cell euro-column">EURO</p>
          </li>
          {currencyList.map(eachCurrency => (
            <CryptocurrencyItem
              key={eachCurrency.id}
              currencyDetails={eachCurrency}
            />
          ))}
        </ul>
      </div>
    )
  }
}
export default CryptocurrenciesList
