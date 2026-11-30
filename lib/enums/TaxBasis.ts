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

import { JsonConverter, JsonCustomConvert } from "json2typescript";

/**
* @export
* @enum {string}
*/
 export enum TaxBasis {
        Collected = 0,
        Recalculated = 1,
        NoVariance = 2,
}

@JsonConverter
export class TaxBasisConverter implements JsonCustomConvert<TaxBasis> {
    serialize(data: TaxBasis) {
        return data;
    }
    deserialize(enumType: string): TaxBasis {
        return TaxBasis[enumType as keyof typeof TaxBasis];
    }
}