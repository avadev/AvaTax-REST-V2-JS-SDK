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
 export enum ThinkingMode {
        low = 0,
        medium = 1,
        high = 2,
}

@JsonConverter
export class ThinkingModeConverter implements JsonCustomConvert<ThinkingMode> {
    serialize(data: ThinkingMode) {
        return data;
    }
    deserialize(enumType: string): ThinkingMode {
        return ThinkingMode[enumType as keyof typeof ThinkingMode];
    }
}