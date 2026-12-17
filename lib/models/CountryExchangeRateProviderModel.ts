/*
 * AvaTax Software Development Kit for JavaScript
 *
 * (c) 2004-2022 Avalara, Inc.
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 *
 * @author     Jonathan Wenger <jonathan.wenger@avalara.com>
 * @author     Sachin Baijal <sachin.baijal@avalara.com>
 * @copyright  2004-2018 Avalara, Inc.
 * @license    https://www.apache.org/licenses/LICENSE-2.0
 * @link       https://github.com/avadev/AvaTax-REST-V2-JS-SDK
 */

import * as Enums from '../enums/index';
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * The system-default exchange-rate provider assigned to a country.
 * @export
 * @class CountryExchangeRateProviderModel
 */
 @JsonObject("CountryExchangeRateProviderModel")
 export class CountryExchangeRateProviderModel {
    /**
     * @type {string}
     * @memberof CountryExchangeRateProviderModel
     */
   @JsonProperty("providerCode", String, true)
   providerCode?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof CountryExchangeRateProviderModel
     */
   @JsonProperty("providerName", String, true)
   providerName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof CountryExchangeRateProviderModel
     */
   @JsonProperty("frequency", String, true)
   frequency?: string | undefined = undefined;
 }