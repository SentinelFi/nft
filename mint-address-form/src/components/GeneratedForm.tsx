import { useState } from 'react';

import {
  ContractActionBar,
  ContractStateWidget,
  TransactionForm,
} from '@openzeppelin/ui-builder-renderer';
import type {
  ContractAdapter,
  ContractSchema,
  ExecutionConfig,
  RenderFormSchema,
} from '@openzeppelin/ui-builder-types';
import { Card, CardContent } from '@openzeppelin/ui-builder-ui';

// Props for GeneratedForm
interface GeneratedFormProps {
  adapter: ContractAdapter;
  isWalletConnected?: boolean;
}

/**
 * Generated Transaction Form for mint_Address
 *
 * This component renders a form for interacting with a blockchain contract.
 * It uses the shared renderer package which ensures consistent behavior
 * with the preview in the builder app.
 */
export default function GeneratedForm({ adapter, isWalletConnected }: GeneratedFormProps) {
  // TODO: Enable this useEffect as a fallback?
  // If the adapter supports runtime schema loading (e.g., via Etherscan)
  // and the injected schema is missing or invalid, this could attempt to load it.
  /*
  const [contractSchema, setContractSchema] = useState<ContractSchema | null>(null);
  */
  const [isWidgetVisible, setIsWidgetVisible] = useState(false);
  const [loadError, _setLoadError] = useState<Error | null>(null);
  // Form schema generated from the builder and transformed by FormSchemaFactory
  const formSchema: RenderFormSchema = {
    layout: {
      columns: 1,
      spacing: 'normal',
      labelPosition: 'top',
    },
    validation: {
      mode: 'onChange',
      showErrors: 'inline',
    },
    theme: {},
    functionId: 'mint_Address',
    title: 'Mint Form',
    description: 'Soroban function: mint',
    contractAddress: 'CCTFC3EUXYVT4J2ZAZKB2OREW4ILOBPR73UAXKFX2IQC2NHGFXONODW2',
    id: 'form-mint_Address',
    fields: [
      {
        id: 'field-30pbbjo',
        name: 'to',
        label: 'To',
        type: 'blockchain-address',
        placeholder: 'Enter to',
        helperText: '',
        defaultValue: '',
        validation: {
          required: true,
        },
        width: 'full',
        transforms: {},
        originalParameterType: 'Address',
      },
    ],
    submitButton: {
      text: 'Execute Mint Form',
      loadingText: 'Processing...',
      variant: 'primary',
    },
    defaultValues: {
      to: '',
    },
  }; /*@@FORM_SCHEMA_JSON@@*/

  // Contract schema injected by generator (loaded or imported by the user)
  const contractSchema: ContractSchema = {
    name: 'Soroban Contract CCTFC3EU...',
    ecosystem: 'stellar',
    functions: [
      {
        id: '__constructor_Address',
        name: '__constructor',
        displayName: '_ constructor',
        description: 'Soroban function: __constructor',
        inputs: [
          {
            name: 'owner',
            type: 'Address',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'mint_Address',
        name: 'mint',
        displayName: 'Mint',
        description: 'Soroban function: mint',
        inputs: [
          {
            name: 'to',
            type: 'Address',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'balance_Address',
        name: 'balance',
        displayName: 'Balance',
        description: 'Soroban function: balance',
        inputs: [
          {
            name: 'account',
            type: 'Address',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'U32',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'owner_of_U32',
        name: 'owner_of',
        displayName: 'Owner of',
        description: 'Soroban function: owner_of',
        inputs: [
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'Address',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'transfer_Address_Address_U32',
        name: 'transfer',
        displayName: 'Transfer',
        description: 'Soroban function: transfer',
        inputs: [
          {
            name: 'from',
            type: 'Address',
          },
          {
            name: 'to',
            type: 'Address',
          },
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'transfer_from_Address_Address_Address_U32',
        name: 'transfer_from',
        displayName: 'Transfer from',
        description: 'Soroban function: transfer_from',
        inputs: [
          {
            name: 'spender',
            type: 'Address',
          },
          {
            name: 'from',
            type: 'Address',
          },
          {
            name: 'to',
            type: 'Address',
          },
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'approve_Address_Address_U32_U32',
        name: 'approve',
        displayName: 'Approve',
        description: 'Soroban function: approve',
        inputs: [
          {
            name: 'approver',
            type: 'Address',
          },
          {
            name: 'approved',
            type: 'Address',
          },
          {
            name: 'token_id',
            type: 'U32',
          },
          {
            name: 'live_until_ledger',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'approve_for_all_Address_Address_U32',
        name: 'approve_for_all',
        displayName: 'Approve for all',
        description: 'Soroban function: approve_for_all',
        inputs: [
          {
            name: 'owner',
            type: 'Address',
          },
          {
            name: 'operator',
            type: 'Address',
          },
          {
            name: 'live_until_ledger',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'get_approved_U32',
        name: 'get_approved',
        displayName: 'Get approved',
        description: 'Soroban function: get_approved',
        inputs: [
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'Option<Address>',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'is_approved_for_all_Address_Address',
        name: 'is_approved_for_all',
        displayName: 'Is approved for all',
        description: 'Soroban function: is_approved_for_all',
        inputs: [
          {
            name: 'owner',
            type: 'Address',
          },
          {
            name: 'operator',
            type: 'Address',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'Bool',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'token_uri_U32',
        name: 'token_uri',
        displayName: 'Token uri',
        description: 'Soroban function: token_uri',
        inputs: [
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'ScString',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'name_',
        name: 'name',
        displayName: 'Name',
        description: 'Soroban function: name',
        inputs: [],
        outputs: [
          {
            name: 'result_0',
            type: 'ScString',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'symbol_',
        name: 'symbol',
        displayName: 'Symbol',
        description: 'Soroban function: symbol',
        inputs: [],
        outputs: [
          {
            name: 'result_0',
            type: 'ScString',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'burn_Address_U32',
        name: 'burn',
        displayName: 'Burn',
        description: 'Soroban function: burn',
        inputs: [
          {
            name: 'from',
            type: 'Address',
          },
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'burn_from_Address_Address_U32',
        name: 'burn_from',
        displayName: 'Burn from',
        description: 'Soroban function: burn_from',
        inputs: [
          {
            name: 'spender',
            type: 'Address',
          },
          {
            name: 'from',
            type: 'Address',
          },
          {
            name: 'token_id',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'total_supply_',
        name: 'total_supply',
        displayName: 'Total supply',
        description: 'Soroban function: total_supply',
        inputs: [],
        outputs: [
          {
            name: 'result_0',
            type: 'U32',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'get_owner_token_id_Address_U32',
        name: 'get_owner_token_id',
        displayName: 'Get owner token id',
        description: 'Soroban function: get_owner_token_id',
        inputs: [
          {
            name: 'owner',
            type: 'Address',
          },
          {
            name: 'index',
            type: 'U32',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'U32',
          },
        ],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'get_token_id_U32',
        name: 'get_token_id',
        displayName: 'Get token id',
        description: 'Soroban function: get_token_id',
        inputs: [
          {
            name: 'index',
            type: 'U32',
          },
        ],
        outputs: [
          {
            name: 'result_0',
            type: 'U32',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'get_owner_',
        name: 'get_owner',
        displayName: 'Get owner',
        description: 'Soroban function: get_owner',
        inputs: [],
        outputs: [
          {
            name: 'result_0',
            type: 'Option<Address>',
          },
        ],
        type: 'function',
        modifiesState: false,
        stateMutability: 'view',
      },
      {
        id: 'transfer_ownership_Address_U32',
        name: 'transfer_ownership',
        displayName: 'Transfer ownership',
        description: 'Soroban function: transfer_ownership',
        inputs: [
          {
            name: 'new_owner',
            type: 'Address',
          },
          {
            name: 'live_until_ledger',
            type: 'U32',
          },
        ],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'accept_ownership_',
        name: 'accept_ownership',
        displayName: 'Accept ownership',
        description: 'Soroban function: accept_ownership',
        inputs: [],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
      {
        id: 'renounce_ownership_',
        name: 'renounce_ownership',
        displayName: 'Renounce ownership',
        description: 'Soroban function: renounce_ownership',
        inputs: [],
        outputs: [],
        type: 'function',
        modifiesState: true,
        stateMutability: 'nonpayable',
      },
    ],
    metadata: {
      specEntries: [
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [95, 95, 99, 111, 110, 115, 116, 114, 117, 99, 116, 111, 114],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [109, 105, 110, 116],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [98, 97, 108, 97, 110, 99, 101],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [97, 99, 99, 111, 117, 110, 116],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeU32',
                    value: 4,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [111, 119, 110, 101, 114, 95, 111, 102],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeAddress',
                    value: 19,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [116, 114, 97, 110, 115, 102, 101, 114],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [102, 114, 111, 109],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [116, 114, 97, 110, 115, 102, 101, 114, 95, 102, 114, 111, 109],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [115, 112, 101, 110, 100, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [102, 114, 111, 109],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [97, 112, 112, 114, 111, 118, 101],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [97, 112, 112, 114, 111, 118, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [97, 112, 112, 114, 111, 118, 101, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114,
                      ],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [97, 112, 112, 114, 111, 118, 101, 95, 102, 111, 114, 95, 97, 108, 108],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 112, 101, 114, 97, 116, 111, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114,
                      ],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [103, 101, 116, 95, 97, 112, 112, 114, 111, 118, 101, 100],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeOption',
                    value: 1000,
                  },
                  _arm: 'option',
                  _value: {
                    _attributes: {
                      valueType: {
                        _switch: {
                          name: 'scSpecTypeAddress',
                          value: 19,
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  105, 115, 95, 97, 112, 112, 114, 111, 118, 101, 100, 95, 102, 111, 114, 95, 97,
                  108, 108,
                ],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 112, 101, 114, 97, 116, 111, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeBool',
                    value: 1,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [116, 111, 107, 101, 110, 95, 117, 114, 105],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeString',
                    value: 16,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [110, 97, 109, 101],
              },
              inputs: [],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeString',
                    value: 16,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [115, 121, 109, 98, 111, 108],
              },
              inputs: [],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeString',
                    value: 16,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [98, 117, 114, 110],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [102, 114, 111, 109],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [98, 117, 114, 110, 95, 102, 114, 111, 109],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [115, 112, 101, 110, 100, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [102, 114, 111, 109],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [116, 111, 107, 101, 110, 95, 105, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [116, 111, 116, 97, 108, 95, 115, 117, 112, 112, 108, 121],
              },
              inputs: [],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeU32',
                    value: 4,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  103, 101, 116, 95, 111, 119, 110, 101, 114, 95, 116, 111, 107, 101, 110, 95, 105,
                  100,
                ],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [105, 110, 100, 101, 120],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeU32',
                    value: 4,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [103, 101, 116, 95, 116, 111, 107, 101, 110, 95, 105, 100],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [105, 110, 100, 101, 120],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeU32',
                    value: 4,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [103, 101, 116, 95, 111, 119, 110, 101, 114],
              },
              inputs: [],
              outputs: [
                {
                  _switch: {
                    name: 'scSpecTypeOption',
                    value: 1000,
                  },
                  _arm: 'option',
                  _value: {
                    _attributes: {
                      valueType: {
                        _switch: {
                          name: 'scSpecTypeAddress',
                          value: 19,
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  116, 114, 97, 110, 115, 102, 101, 114, 95, 111, 119, 110, 101, 114, 115, 104, 105,
                  112,
                ],
              },
              inputs: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [110, 101, 119, 95, 111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114,
                      ],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [97, 99, 99, 101, 112, 116, 95, 111, 119, 110, 101, 114, 115, 104, 105, 112],
              },
              inputs: [],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryFunctionV0',
            value: 0,
          },
          _arm: 'functionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  114, 101, 110, 111, 117, 110, 99, 101, 95, 111, 119, 110, 101, 114, 115, 104, 105,
                  112,
                ],
              },
              inputs: [],
              outputs: [],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 32, 102, 111, 114, 32, 101,
                  110, 117, 109, 101, 114, 97, 116, 105, 111, 110, 32, 111, 102, 32, 97, 99, 99,
                  111, 117, 110, 116, 115, 32, 112, 101, 114, 32, 114, 111, 108, 101, 46,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [82, 111, 108, 101, 65, 99, 99, 111, 117, 110, 116, 75, 101, 121],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [105, 110, 100, 101, 120],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [114, 111, 108, 101],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeSymbol',
                        value: 17,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 97, 99, 99, 101, 115, 115, 32,
                  99, 111, 110, 116, 114, 111, 108,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  65, 99, 99, 101, 115, 115, 67, 111, 110, 116, 114, 111, 108, 83, 116, 111, 114,
                  97, 103, 101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [82, 111, 108, 101, 65, 99, 99, 111, 117, 110, 116, 115],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeUdt',
                            value: 2000,
                          },
                          _arm: 'udt',
                          _value: {
                            _attributes: {
                              name: {
                                type: 'Buffer',
                                data: [
                                  82, 111, 108, 101, 65, 99, 99, 111, 117, 110, 116, 75, 101, 121,
                                ],
                              },
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [72, 97, 115, 82, 111, 108, 101],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                        {
                          _switch: {
                            name: 'scSpecTypeSymbol',
                            value: 17,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [
                          82, 111, 108, 101, 65, 99, 99, 111, 117, 110, 116, 115, 67, 111, 117, 110,
                          116,
                        ],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeSymbol',
                            value: 17,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [82, 111, 108, 101, 65, 100, 109, 105, 110],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeSymbol',
                            value: 17,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 100, 109, 105, 110],
                      },
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [80, 101, 110, 100, 105, 110, 103, 65, 100, 109, 105, 110],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtErrorEnumV0',
            value: 4,
          },
          _arm: 'udtErrorEnumV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  65, 99, 99, 101, 115, 115, 67, 111, 110, 116, 114, 111, 108, 69, 114, 114, 111,
                  114,
                ],
              },
              cases: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [85, 110, 97, 117, 116, 104, 111, 114, 105, 122, 101, 100],
                    },
                    value: 1210,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [65, 100, 109, 105, 110, 78, 111, 116, 83, 101, 116],
                    },
                    value: 1211,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 101, 120, 79, 117, 116, 79, 102, 66, 111, 117, 110, 100, 115,
                      ],
                    },
                    value: 1212,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        65, 100, 109, 105, 110, 82, 111, 108, 101, 78, 111, 116, 70, 111, 117, 110,
                        100,
                      ],
                    },
                    value: 1213,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        82, 111, 108, 101, 67, 111, 117, 110, 116, 73, 115, 78, 111, 116, 90, 101,
                        114, 111,
                      ],
                    },
                    value: 1214,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [82, 111, 108, 101, 78, 111, 116, 70, 111, 117, 110, 100],
                    },
                    value: 1215,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [65, 100, 109, 105, 110, 65, 108, 114, 101, 97, 100, 121, 83, 101, 116],
                    },
                    value: 1216,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [82, 111, 108, 101, 78, 111, 116, 72, 101, 108, 100],
                    },
                    value: 1217,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [82, 111, 108, 101, 73, 115, 69, 109, 112, 116, 121],
                    },
                    value: 1218,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  96, 79, 119, 110, 97, 98, 108, 101, 96, 32, 117, 116, 105, 108, 105, 116, 121, 46,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  79, 119, 110, 97, 98, 108, 101, 83, 116, 111, 114, 97, 103, 101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [79, 119, 110, 101, 114],
                      },
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [80, 101, 110, 100, 105, 110, 103, 79, 119, 110, 101, 114],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtErrorEnumV0',
            value: 4,
          },
          _arm: 'udtErrorEnumV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [79, 119, 110, 97, 98, 108, 101, 69, 114, 114, 111, 114],
              },
              cases: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [79, 119, 110, 101, 114, 78, 111, 116, 83, 101, 116],
                    },
                    value: 1220,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        84, 114, 97, 110, 115, 102, 101, 114, 73, 110, 80, 114, 111, 103, 114, 101,
                        115, 115,
                      ],
                    },
                    value: 1221,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [79, 119, 110, 101, 114, 65, 108, 114, 101, 97, 100, 121, 83, 101, 116],
                    },
                    value: 1222,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtErrorEnumV0',
            value: 4,
          },
          _arm: 'udtErrorEnumV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  82, 111, 108, 101, 84, 114, 97, 110, 115, 102, 101, 114, 69, 114, 114, 111, 114,
                ],
              },
              cases: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        78, 111, 80, 101, 110, 100, 105, 110, 103, 84, 114, 97, 110, 115, 102, 101,
                        114,
                      ],
                    },
                    value: 1200,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 76, 105, 118, 101, 85, 110, 116, 105, 108,
                        76, 101, 100, 103, 101, 114,
                      ],
                    },
                    value: 1201,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 80, 101, 110, 100, 105, 110, 103, 65, 99,
                        99, 111, 117, 110, 116,
                      ],
                    },
                    value: 1202,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 97, 108, 108, 111, 119, 108,
                  105, 115, 116, 32, 101, 120, 116, 101, 110, 115, 105, 111, 110,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  65, 108, 108, 111, 119, 76, 105, 115, 116, 83, 116, 111, 114, 97, 103, 101, 75,
                  101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [
                          83, 116, 111, 114, 101, 115, 32, 116, 104, 101, 32, 97, 108, 108, 111,
                          119, 101, 100, 32, 115, 116, 97, 116, 117, 115, 32, 111, 102, 32, 97, 110,
                          32, 97, 99, 99, 111, 117, 110, 116,
                        ],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 108, 108, 111, 119, 101, 100],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 98, 108, 111, 99, 107, 108,
                  105, 115, 116, 32, 101, 120, 116, 101, 110, 115, 105, 111, 110,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  66, 108, 111, 99, 107, 76, 105, 115, 116, 83, 116, 111, 114, 97, 103, 101, 75,
                  101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [
                          83, 116, 111, 114, 101, 115, 32, 116, 104, 101, 32, 98, 108, 111, 99, 107,
                          101, 100, 32, 115, 116, 97, 116, 117, 115, 32, 111, 102, 32, 97, 110, 32,
                          97, 99, 99, 111, 117, 110, 116,
                        ],
                      },
                      name: {
                        type: 'Buffer',
                        data: [66, 108, 111, 99, 107, 101, 100],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 32, 116, 104, 97, 116, 32,
                  109, 97, 112, 115, 32, 116, 111, 32, 91, 96, 65, 108, 108, 111, 119, 97, 110, 99,
                  101, 68, 97, 116, 97, 96, 93,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [65, 108, 108, 111, 119, 97, 110, 99, 101, 75, 101, 121],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [115, 112, 101, 110, 100, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 99, 111, 110, 116, 97, 105, 110, 101, 114,
                  32, 102, 111, 114, 32, 116, 104, 101, 32, 97, 109, 111, 117, 110, 116, 32, 111,
                  102, 32, 116, 111, 107, 101, 110, 115, 32, 102, 111, 114, 32, 119, 104, 105, 99,
                  104, 32, 97, 110, 32, 97, 108, 108, 111, 119, 97, 110, 99, 101, 32, 105, 115, 32,
                  103, 114, 97, 110, 116, 101, 100, 10, 97, 110, 100, 32, 116, 104, 101, 32, 108,
                  101, 100, 103, 101, 114, 32, 110, 117, 109, 98, 101, 114, 32, 97, 116, 32, 119,
                  104, 105, 99, 104, 32, 116, 104, 105, 115, 32, 97, 108, 108, 111, 119, 97, 110,
                  99, 101, 32, 101, 120, 112, 105, 114, 101, 115, 46,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [65, 108, 108, 111, 119, 97, 110, 99, 101, 68, 97, 116, 97],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [97, 109, 111, 117, 110, 116],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeI128',
                        value: 11,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114,
                      ],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 96, 70, 117, 110, 103, 105, 98, 108, 101, 84,
                  111, 107, 101, 110, 96,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [83, 116, 111, 114, 97, 103, 101, 75, 101, 121],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [84, 111, 116, 97, 108, 83, 117, 112, 112, 108, 121],
                      },
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [66, 97, 108, 97, 110, 99, 101],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 108, 108, 111, 119, 97, 110, 99, 101],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeUdt',
                            value: 2000,
                          },
                          _arm: 'udt',
                          _value: {
                            _attributes: {
                              name: {
                                type: 'Buffer',
                                data: [65, 108, 108, 111, 119, 97, 110, 99, 101, 75, 101, 121],
                              },
                            },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 99, 111, 110, 116, 97, 105, 110, 101, 114,
                  32, 102, 111, 114, 32, 116, 111, 107, 101, 110, 32, 109, 101, 116, 97, 100, 97,
                  116, 97,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [77, 101, 116, 97, 100, 97, 116, 97],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [100, 101, 99, 105, 109, 97, 108, 115],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [110, 97, 109, 101],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeString',
                        value: 16,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [115, 121, 109, 98, 111, 108],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeString',
                        value: 16,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 32, 102, 111, 114, 32, 97, 99,
                  99, 101, 115, 115, 105, 110, 103, 32, 116, 104, 101, 32, 83, 65, 67, 32, 97, 100,
                  100, 114, 101, 115, 115,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  83, 65, 67, 65, 100, 109, 105, 110, 71, 101, 110, 101, 114, 105, 99, 68, 97, 116,
                  97, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [83, 97, 99],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 32, 102, 111, 114, 32, 97, 99,
                  99, 101, 115, 115, 105, 110, 103, 32, 116, 104, 101, 32, 83, 65, 67, 32, 97, 100,
                  100, 114, 101, 115, 115,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  83, 65, 67, 65, 100, 109, 105, 110, 87, 114, 97, 112, 112, 101, 114, 68, 97, 116,
                  97, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [83, 97, 99],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtErrorEnumV0',
            value: 4,
          },
          _arm: 'udtErrorEnumV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  70, 117, 110, 103, 105, 98, 108, 101, 84, 111, 107, 101, 110, 69, 114, 114, 111,
                  114,
                ],
              },
              cases: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 101, 114, 114,
                        111, 114, 32, 114, 101, 108, 97, 116, 101, 100, 32, 116, 111, 32, 116, 104,
                        101, 32, 99, 117, 114, 114, 101, 110, 116, 32, 98, 97, 108, 97, 110, 99,
                        101, 32, 111, 102, 32, 97, 99, 99, 111, 117, 110, 116, 32, 102, 114, 111,
                        109, 32, 119, 104, 105, 99, 104, 10, 116, 111, 107, 101, 110, 115, 32, 97,
                        114, 101, 32, 101, 120, 112, 101, 99, 116, 101, 100, 32, 116, 111, 32, 98,
                        101, 32, 116, 114, 97, 110, 115, 102, 101, 114, 114, 101, 100, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 115, 117, 102, 102, 105, 99, 105, 101, 110, 116, 66, 97, 108, 97,
                        110, 99, 101,
                      ],
                    },
                    value: 100,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 102, 97, 105, 108,
                        117, 114, 101, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 97, 108, 108,
                        111, 119, 97, 110, 99, 101, 32, 109, 101, 99, 104, 97, 110, 105, 115, 109,
                        32, 119, 104, 101, 110, 32, 97, 32, 103, 105, 118, 101, 110, 32, 115, 112,
                        101, 110, 100, 101, 114, 10, 100, 111, 101, 115, 110, 39, 116, 32, 104, 97,
                        118, 101, 32, 101, 110, 111, 117, 103, 104, 32, 97, 108, 108, 111, 119, 97,
                        110, 99, 101, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 115, 117, 102, 102, 105, 99, 105, 101, 110, 116, 65, 108, 108, 111,
                        119, 97, 110, 99, 101,
                      ],
                    },
                    value: 101,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 105, 110, 118,
                        97, 108, 105, 100, 32, 118, 97, 108, 117, 101, 32, 102, 111, 114, 32, 96,
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114, 96, 32, 119, 104, 101, 110, 32, 115, 101, 116, 116, 105, 110, 103,
                        32, 97, 110, 10, 97, 108, 108, 111, 119, 97, 110, 99, 101, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 76, 105, 118, 101, 85, 110, 116, 105, 108,
                        76, 101, 100, 103, 101, 114,
                      ],
                    },
                    value: 102,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 101, 114, 114,
                        111, 114, 32, 119, 104, 101, 110, 32, 97, 110, 32, 105, 110, 112, 117, 116,
                        32, 116, 104, 97, 116, 32, 109, 117, 115, 116, 32, 98, 101, 32, 62, 61, 32,
                        48,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [76, 101, 115, 115, 84, 104, 97, 110, 90, 101, 114, 111],
                    },
                    value: 103,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 111, 118, 101, 114, 102, 108,
                        111, 119, 32, 119, 104, 101, 110, 32, 97, 100, 100, 105, 110, 103, 32, 116,
                        119, 111, 32, 118, 97, 108, 117, 101, 115,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [77, 97, 116, 104, 79, 118, 101, 114, 102, 108, 111, 119],
                    },
                    value: 104,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 99, 99, 101, 115, 115, 32,
                        116, 111, 32, 117, 110, 105, 110, 105, 116, 105, 97, 108, 105, 122, 101,
                        100, 32, 109, 101, 116, 97, 100, 97, 116, 97,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [85, 110, 115, 101, 116, 77, 101, 116, 97, 100, 97, 116, 97],
                    },
                    value: 105,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 97, 116, 32, 116,
                        104, 101, 32, 111, 112, 101, 114, 97, 116, 105, 111, 110, 32, 119, 111, 117,
                        108, 100, 32, 104, 97, 118, 101, 32, 99, 97, 117, 115, 101, 100, 32, 96,
                        116, 111, 116, 97, 108, 95, 115, 117, 112, 112, 108, 121, 96, 32, 116, 111,
                        32, 101, 120, 99, 101, 101, 100, 10, 116, 104, 101, 32, 96, 99, 97, 112, 96,
                        46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [69, 120, 99, 101, 101, 100, 101, 100, 67, 97, 112],
                    },
                    value: 106,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 115, 117,
                        112, 112, 108, 105, 101, 100, 32, 96, 99, 97, 112, 96, 32, 105, 115, 32,
                        110, 111, 116, 32, 97, 32, 118, 97, 108, 105, 100, 32, 99, 97, 112, 32, 118,
                        97, 108, 117, 101, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [73, 110, 118, 97, 108, 105, 100, 67, 97, 112],
                    },
                    value: 107,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 67, 97,
                        112, 32, 119, 97, 115, 32, 110, 111, 116, 32, 115, 101, 116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [67, 97, 112, 78, 111, 116, 83, 101, 116],
                    },
                    value: 108,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 83, 65, 67,
                        32, 97, 100, 100, 114, 101, 115, 115, 32, 119, 97, 115, 32, 110, 111, 116,
                        32, 115, 101, 116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [83, 65, 67, 78, 111, 116, 83, 101, 116],
                    },
                    value: 109,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 83, 65, 67, 32, 97,
                        100, 100, 114, 101, 115, 115, 32, 100, 105, 102, 102, 101, 114, 101, 110,
                        116, 32, 116, 104, 97, 110, 32, 101, 120, 112, 101, 99, 116, 101, 100, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        83, 65, 67, 65, 100, 100, 114, 101, 115, 115, 77, 105, 115, 109, 97, 116,
                        99, 104,
                      ],
                    },
                    value: 110,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 109, 105, 115, 115,
                        105, 110, 103, 32, 102, 117, 110, 99, 116, 105, 111, 110, 32, 112, 97, 114,
                        97, 109, 101, 116, 101, 114, 32, 105, 110, 32, 116, 104, 101, 32, 83, 65,
                        67, 32, 99, 111, 110, 116, 114, 97, 99, 116, 32, 99, 111, 110, 116, 101,
                        120, 116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        83, 65, 67, 77, 105, 115, 115, 105, 110, 103, 70, 110, 80, 97, 114, 97, 109,
                      ],
                    },
                    value: 111,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 105, 110, 118,
                        97, 108, 105, 100, 32, 102, 117, 110, 99, 116, 105, 111, 110, 32, 112, 97,
                        114, 97, 109, 101, 116, 101, 114, 32, 105, 110, 32, 116, 104, 101, 32, 83,
                        65, 67, 32, 99, 111, 110, 116, 114, 97, 99, 116, 32, 99, 111, 110, 116, 101,
                        120, 116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        83, 65, 67, 73, 110, 118, 97, 108, 105, 100, 70, 110, 80, 97, 114, 97, 109,
                      ],
                    },
                    value: 112,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        84, 104, 101, 32, 117, 115, 101, 114, 32, 105, 115, 32, 110, 111, 116, 32,
                        97, 108, 108, 111, 119, 101, 100, 32, 116, 111, 32, 112, 101, 114, 102, 111,
                        114, 109, 32, 116, 104, 105, 115, 32, 111, 112, 101, 114, 97, 116, 105, 111,
                        110,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [85, 115, 101, 114, 78, 111, 116, 65, 108, 108, 111, 119, 101, 100],
                    },
                    value: 113,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        84, 104, 101, 32, 117, 115, 101, 114, 32, 105, 115, 32, 98, 108, 111, 99,
                        107, 101, 100, 32, 97, 110, 100, 32, 99, 97, 110, 110, 111, 116, 32, 112,
                        101, 114, 102, 111, 114, 109, 32, 116, 104, 105, 115, 32, 111, 112, 101,
                        114, 97, 116, 105, 111, 110,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [85, 115, 101, 114, 66, 108, 111, 99, 107, 101, 100],
                    },
                    value: 114,
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 99, 111, 110, 115, 101, 99,
                  117, 116, 105, 118, 101, 32, 101, 120, 116, 101, 110, 115, 105, 111, 110, 32, 111,
                  102, 10, 96, 78, 111, 110, 70, 117, 110, 103, 105, 98, 108, 101, 84, 111, 107,
                  101, 110, 96,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  78, 70, 84, 67, 111, 110, 115, 101, 99, 117, 116, 105, 118, 101, 83, 116, 111,
                  114, 97, 103, 101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 112, 112, 114, 111, 118, 97, 108],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [79, 119, 110, 101, 114],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [
                          79, 119, 110, 101, 114, 115, 104, 105, 112, 66, 117, 99, 107, 101, 116,
                        ],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [66, 117, 114, 110, 101, 100, 84, 111, 107, 101, 110],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [79, 119, 110, 101, 114, 84, 111, 107, 101, 110, 115, 75, 101, 121],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [105, 110, 100, 101, 120],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [111, 119, 110, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 101, 110, 117, 109, 101, 114,
                  97, 98, 108, 101, 32, 101, 120, 116, 101, 110, 115, 105, 111, 110, 32, 111, 102,
                  10, 96, 78, 111, 110, 70, 117, 110, 103, 105, 98, 108, 101, 84, 111, 107, 101,
                  110, 96,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  78, 70, 84, 69, 110, 117, 109, 101, 114, 97, 98, 108, 101, 83, 116, 111, 114, 97,
                  103, 101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [84, 111, 116, 97, 108, 83, 117, 112, 112, 108, 121],
                      },
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [79, 119, 110, 101, 114, 84, 111, 107, 101, 110, 115],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeUdt',
                            value: 2000,
                          },
                          _arm: 'udt',
                          _value: {
                            _attributes: {
                              name: {
                                type: 'Buffer',
                                data: [
                                  79, 119, 110, 101, 114, 84, 111, 107, 101, 110, 115, 75, 101, 121,
                                ],
                              },
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [
                          79, 119, 110, 101, 114, 84, 111, 107, 101, 110, 115, 73, 110, 100, 101,
                          120,
                        ],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [71, 108, 111, 98, 97, 108, 84, 111, 107, 101, 110, 115],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [
                          71, 108, 111, 98, 97, 108, 84, 111, 107, 101, 110, 115, 73, 110, 100, 101,
                          120,
                        ],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 99, 111, 110, 116, 97, 105, 110, 101, 114,
                  32, 102, 111, 114, 32, 114, 111, 121, 97, 108, 116, 121, 32, 105, 110, 102, 111,
                  114, 109, 97, 116, 105, 111, 110,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [82, 111, 121, 97, 108, 116, 121, 73, 110, 102, 111],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [98, 97, 115, 105, 115, 95, 112, 111, 105, 110, 116, 115],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [114, 101, 99, 101, 105, 118, 101, 114],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  114, 111, 121, 97, 108, 116, 121, 32, 100, 97, 116, 97,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  78, 70, 84, 82, 111, 121, 97, 108, 116, 105, 101, 115, 83, 116, 111, 114, 97, 103,
                  101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [68, 101, 102, 97, 117, 108, 116, 82, 111, 121, 97, 108, 116, 121],
                      },
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [84, 111, 107, 101, 110, 82, 111, 121, 97, 108, 116, 121],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 99, 111, 110, 116, 97, 105, 110, 101, 114,
                  32, 102, 111, 114, 32, 116, 104, 101, 32, 116, 111, 107, 101, 110, 32, 102, 111,
                  114, 32, 119, 104, 105, 99, 104, 32, 97, 110, 32, 97, 112, 112, 114, 111, 118, 97,
                  108, 32, 105, 115, 32, 103, 114, 97, 110, 116, 101, 100, 10, 97, 110, 100, 32,
                  116, 104, 101, 32, 108, 101, 100, 103, 101, 114, 32, 110, 117, 109, 98, 101, 114,
                  32, 97, 116, 32, 119, 104, 105, 99, 104, 32, 116, 104, 105, 115, 32, 97, 112, 112,
                  114, 111, 118, 97, 108, 32, 101, 120, 112, 105, 114, 101, 115, 46,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [65, 112, 112, 114, 111, 118, 97, 108, 68, 97, 116, 97],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [97, 112, 112, 114, 111, 118, 101, 100],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeAddress',
                        value: 19,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114,
                      ],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeU32',
                        value: 4,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtStructV0',
            value: 1,
          },
          _arm: 'udtStructV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 99, 111, 110, 116, 97, 105, 110, 101, 114,
                  32, 102, 111, 114, 32, 116, 111, 107, 101, 110, 32, 109, 101, 116, 97, 100, 97,
                  116, 97,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [77, 101, 116, 97, 100, 97, 116, 97],
              },
              fields: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [98, 97, 115, 101, 95, 117, 114, 105],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeString',
                        value: 16,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [110, 97, 109, 101],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeString',
                        value: 16,
                      },
                    },
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [],
                    },
                    name: {
                      type: 'Buffer',
                      data: [115, 121, 109, 98, 111, 108],
                    },
                    type: {
                      _switch: {
                        name: 'scSpecTypeString',
                        value: 16,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [
                  83, 116, 111, 114, 97, 103, 101, 32, 107, 101, 121, 115, 32, 102, 111, 114, 32,
                  116, 104, 101, 32, 100, 97, 116, 97, 32, 97, 115, 115, 111, 99, 105, 97, 116, 101,
                  100, 32, 119, 105, 116, 104, 32, 96, 78, 111, 110, 70, 117, 110, 103, 105, 98,
                  108, 101, 84, 111, 107, 101, 110, 96,
                ],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [78, 70, 84, 83, 116, 111, 114, 97, 103, 101, 75, 101, 121],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [79, 119, 110, 101, 114],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [66, 97, 108, 97, 110, 99, 101],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 112, 112, 114, 111, 118, 97, 108],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeU32',
                            value: 4,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseTupleV0',
                    value: 1,
                  },
                  _arm: 'tupleCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [65, 112, 112, 114, 111, 118, 97, 108, 70, 111, 114, 65, 108, 108],
                      },
                      type: [
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                        {
                          _switch: {
                            name: 'scSpecTypeAddress',
                            value: 19,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [77, 101, 116, 97, 100, 97, 116, 97],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtUnionV0',
            value: 2,
          },
          _arm: 'udtUnionV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  78, 70, 84, 83, 101, 113, 117, 101, 110, 116, 105, 97, 108, 83, 116, 111, 114, 97,
                  103, 101, 75, 101, 121,
                ],
              },
              cases: [
                {
                  _switch: {
                    name: 'scSpecUdtUnionCaseVoidV0',
                    value: 0,
                  },
                  _arm: 'voidCase',
                  _value: {
                    _attributes: {
                      doc: {
                        type: 'Buffer',
                        data: [],
                      },
                      name: {
                        type: 'Buffer',
                        data: [84, 111, 107, 101, 110, 73, 100, 67, 111, 117, 110, 116, 101, 114],
                      },
                    },
                  },
                },
              ],
            },
          },
        },
        {
          _switch: {
            name: 'scSpecEntryUdtErrorEnumV0',
            value: 4,
          },
          _arm: 'udtErrorEnumV0',
          _value: {
            _attributes: {
              doc: {
                type: 'Buffer',
                data: [],
              },
              lib: {
                type: 'Buffer',
                data: [],
              },
              name: {
                type: 'Buffer',
                data: [
                  78, 111, 110, 70, 117, 110, 103, 105, 98, 108, 101, 84, 111, 107, 101, 110, 69,
                  114, 114, 111, 114,
                ],
              },
              cases: [
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 110, 111, 110, 45,
                        101, 120, 105, 115, 116, 101, 110, 116, 32, 96, 116, 111, 107, 101, 110, 95,
                        105, 100, 96, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        78, 111, 110, 69, 120, 105, 115, 116, 101, 110, 116, 84, 111, 107, 101, 110,
                      ],
                    },
                    value: 200,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 101, 114, 114,
                        111, 114, 32, 114, 101, 108, 97, 116, 101, 100, 32, 116, 111, 32, 116, 104,
                        101, 32, 111, 119, 110, 101, 114, 115, 104, 105, 112, 32, 111, 118, 101,
                        114, 32, 97, 32, 112, 97, 114, 116, 105, 99, 117, 108, 97, 114, 32, 116,
                        111, 107, 101, 110, 46, 10, 85, 115, 101, 100, 32, 105, 110, 32, 116, 114,
                        97, 110, 115, 102, 101, 114, 115, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [73, 110, 99, 111, 114, 114, 101, 99, 116, 79, 119, 110, 101, 114],
                    },
                    value: 201,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 102, 97, 105, 108,
                        117, 114, 101, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 96, 111, 112,
                        101, 114, 97, 116, 111, 114, 96, 115, 32, 97, 112, 112, 114, 111, 118, 97,
                        108, 46, 32, 85, 115, 101, 100, 32, 105, 110, 32, 116, 114, 97, 110, 115,
                        102, 101, 114, 115, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 115, 117, 102, 102, 105, 99, 105, 101, 110, 116, 65, 112, 112, 114,
                        111, 118, 97, 108,
                      ],
                    },
                    value: 202,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 32, 102, 97, 105, 108,
                        117, 114, 101, 32, 119, 105, 116, 104, 32, 116, 104, 101, 32, 96, 97, 112,
                        112, 114, 111, 118, 101, 114, 96, 32, 111, 102, 32, 97, 32, 116, 111, 107,
                        101, 110, 32, 116, 111, 32, 98, 101, 32, 97, 112, 112, 114, 111, 118, 101,
                        100, 46, 32, 85, 115, 101, 100, 10, 105, 110, 32, 97, 112, 112, 114, 111,
                        118, 97, 108, 115, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 65, 112, 112, 114, 111, 118, 101, 114,
                      ],
                    },
                    value: 203,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 105, 110, 118,
                        97, 108, 105, 100, 32, 118, 97, 108, 117, 101, 32, 102, 111, 114, 32, 96,
                        108, 105, 118, 101, 95, 117, 110, 116, 105, 108, 95, 108, 101, 100, 103,
                        101, 114, 96, 32, 119, 104, 101, 110, 32, 115, 101, 116, 116, 105, 110, 103,
                        10, 97, 112, 112, 114, 111, 118, 97, 108, 115, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 76, 105, 118, 101, 85, 110, 116, 105, 108,
                        76, 101, 100, 103, 101, 114,
                      ],
                    },
                    value: 204,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 111, 118, 101, 114, 102, 108,
                        111, 119, 32, 119, 104, 101, 110, 32, 97, 100, 100, 105, 110, 103, 32, 116,
                        119, 111, 32, 118, 97, 108, 117, 101, 115,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [77, 97, 116, 104, 79, 118, 101, 114, 102, 108, 111, 119],
                    },
                    value: 205,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 108, 108, 32, 112, 111,
                        115, 115, 105, 98, 108, 101, 32, 96, 116, 111, 107, 101, 110, 95, 105, 100,
                        96, 115, 32, 97, 114, 101, 32, 97, 108, 114, 101, 97, 100, 121, 32, 105,
                        110, 32, 117, 115, 101, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        84, 111, 107, 101, 110, 73, 68, 115, 65, 114, 101, 68, 101, 112, 108, 101,
                        116, 101, 100,
                      ],
                    },
                    value: 206,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 110, 32, 105, 110, 118,
                        97, 108, 105, 100, 32, 97, 109, 111, 117, 110, 116, 32, 116, 111, 32, 98,
                        97, 116, 99, 104, 32, 109, 105, 110, 116, 32, 105, 110, 32, 96, 99, 111,
                        110, 115, 101, 99, 117, 116, 105, 118, 101, 96, 32, 101, 120, 116, 101, 110,
                        115, 105, 111, 110, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [73, 110, 118, 97, 108, 105, 100, 65, 109, 111, 117, 110, 116],
                    },
                    value: 207,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 116, 111,
                        107, 101, 110, 32, 100, 111, 101, 115, 32, 110, 111, 116, 32, 101, 120, 105,
                        115, 116, 32, 105, 110, 32, 111, 119, 110, 101, 114, 39, 115, 32, 108, 105,
                        115, 116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        84, 111, 107, 101, 110, 78, 111, 116, 70, 111, 117, 110, 100, 73, 110, 79,
                        119, 110, 101, 114, 76, 105, 115, 116,
                      ],
                    },
                    value: 208,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 116, 111,
                        107, 101, 110, 32, 100, 111, 101, 115, 32, 110, 111, 116, 32, 101, 120, 105,
                        115, 116, 32, 105, 110, 32, 103, 108, 111, 98, 97, 108, 32, 108, 105, 115,
                        116, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        84, 111, 107, 101, 110, 78, 111, 116, 70, 111, 117, 110, 100, 73, 110, 71,
                        108, 111, 98, 97, 108, 76, 105, 115, 116,
                      ],
                    },
                    value: 209,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 97, 99, 99, 101, 115, 115, 32,
                        116, 111, 32, 117, 110, 115, 101, 116, 32, 109, 101, 116, 97, 100, 97, 116,
                        97, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [85, 110, 115, 101, 116, 77, 101, 116, 97, 100, 97, 116, 97],
                    },
                    value: 210,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 108, 101,
                        110, 103, 116, 104, 32, 111, 102, 32, 116, 104, 101, 32, 98, 97, 115, 101,
                        32, 85, 82, 73, 32, 101, 120, 99, 101, 101, 100, 115, 32, 116, 104, 101, 32,
                        109, 97, 120, 105, 109, 117, 109, 32, 97, 108, 108, 111, 119, 101, 100, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        66, 97, 115, 101, 85, 114, 105, 77, 97, 120, 76, 101, 110, 69, 120, 99, 101,
                        101, 100, 101, 100,
                      ],
                    },
                    value: 211,
                  },
                },
                {
                  _attributes: {
                    doc: {
                      type: 'Buffer',
                      data: [
                        73, 110, 100, 105, 99, 97, 116, 101, 115, 32, 116, 104, 101, 32, 114, 111,
                        121, 97, 108, 116, 121, 32, 97, 109, 111, 117, 110, 116, 32, 105, 115, 32,
                        104, 105, 103, 104, 101, 114, 32, 116, 104, 97, 110, 32, 49, 48, 95, 48, 48,
                        48, 32, 40, 49, 48, 48, 37, 41, 32, 98, 97, 115, 105, 115, 32, 112, 111,
                        105, 110, 116, 115, 46,
                      ],
                    },
                    name: {
                      type: 'Buffer',
                      data: [
                        73, 110, 118, 97, 108, 105, 100, 82, 111, 121, 97, 108, 116, 121, 65, 109,
                        111, 117, 110, 116,
                      ],
                    },
                    value: 212,
                  },
                },
              ],
            },
          },
        },
      ],
    },
    address: 'CCTFC3EUXYVT4J2ZAZKB2OREW4ILOBPR73UAXKFX2IQC2NHGFXONODW2',
  };

  // Execution configuration selected in the builder
  const executionConfig: ExecutionConfig | undefined = {
    method: 'eoa',
    allowAny: true,
  };

  const contractAddress = formSchema.contractAddress;

  // TODO: Enable this useEffect as a fallback?
  // If the adapter supports runtime schema loading (e.g., via Etherscan)
  // and the injected schema is missing or invalid, this could attempt to load it.
  /*
  useEffect(() => {
    setLoadError(null);
    setContractSchema(null);

    if (contractAddress) {
      adapter
        .loadContract(contractAddress)
        .then(setContractSchema)
        .catch((err: unknown) => {
          // Catch error during contract loading
          logger.error('GeneratedForm', 'Error loading contract schema:', err);
          // Create a new Error object if caught value is not already one
          const errorToSet =
            err instanceof Error ? err : new Error('Failed to load contract state');
          setLoadError(errorToSet);
          setContractSchema(null);
        });
    } else {
      setContractSchema(null);
    }
  }, [contractAddress, adapter]);
  */

  // Decide which schema to use: prioritize injected, fallback maybe later?
  const schemaToUse = contractSchema; // Sticking to injected schema for now

  const toggleWidget = () => {
    setIsWidgetVisible((prev: boolean) => !prev);
  };

  return (
    <div className="space-y-6">
      {/* Contract Action Bar - consistent with builder app */}
      {adapter.networkConfig && (
        <ContractActionBar
          networkConfig={adapter.networkConfig}
          contractAddress={contractAddress}
          onToggleContractState={toggleWidget}
          isWidgetExpanded={isWidgetVisible}
        />
      )}

      <div className="flex gap-4">
        {/* Contract State Widget on the left side - matching builder app layout */}
        {contractAddress && isWidgetVisible && (
          <div className="w-[300px] flex-shrink-0">
            <div className="sticky top-4">
              <ContractStateWidget
                contractSchema={schemaToUse}
                contractAddress={contractAddress}
                adapter={adapter}
                isVisible={isWidgetVisible}
                onToggle={toggleWidget}
                error={loadError}
              />
            </div>
          </div>
        )}

        {/* Main form on the right side */}
        <div className="flex-1">
          <Card>
            <CardContent className="space-y-4">
              <TransactionForm
                schema={formSchema}
                contractSchema={contractSchema}
                adapter={adapter}
                isWalletConnected={isWalletConnected}
                executionConfig={executionConfig}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
