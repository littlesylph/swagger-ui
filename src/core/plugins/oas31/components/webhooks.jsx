/**
 * @prettier
 */
import React from "react"
import PropTypes from "prop-types"
import { List, Map } from "immutable"

const Webhooks = ({
  specSelectors,
  getComponent,
  layoutSelectors,
  layoutActions,
  getConfigs,
  oas3Selectors,
}) => {
  const taggedWebhooks = specSelectors.selectWebhooksOperationsByTag()
  const flatWebhooks = specSelectors.selectWebhooksOperations()
  const hasTaggedWebhooks = taggedWebhooks && taggedWebhooks.size > 0
  const hasFlatWebhooks = flatWebhooks && Object.keys(flatWebhooks).length > 0

  if (!hasTaggedWebhooks && !hasFlatWebhooks) {
    return null
  }

  const OperationContainer = getComponent("OperationContainer", true)
  const OperationTag = getComponent("OperationTag")

  // If we have tagged webhooks, render grouped by tags (expandable)
  if (hasTaggedWebhooks) {
    return (
      <div className="webhooks">
        <h2>Webhooks</h2>
        {taggedWebhooks
          .map((operations, tag) => {
            const tagObj = Map({
              tagDetails: Map({ description: null }),
              operations,
            })

            return (
              <OperationTag
                key={`webhook-tag-${tag}`}
                tagObj={tagObj}
                tag={tag}
                oas3Selectors={oas3Selectors}
                layoutSelectors={layoutSelectors}
                layoutActions={layoutActions}
                getConfigs={getConfigs}
                getComponent={getComponent}
                specUrl={specSelectors.url()}
              >
                <div className="operation-tag-content">
                  {operations.map((op) => {
                    const path = op.get("path")
                    const method = op.get("method")
                    const specPath = op.get("specPath")

                    return (
                      <OperationContainer
                        key={`${path}-${method}-webhook`}
                        op={Map({ operation: op.get("operation") })}
                        tag={tag}
                        method={method}
                        path={path}
                        specPath={
                          List.isList(specPath) ? specPath : List(specPath)
                        }
                        allowTryItOut={false}
                      />
                    )
                  }).toArray()}
                </div>
              </OperationTag>
            )
          })
          .toArray()}
      </div>
    )
  }

  // Fallback: render flat (no tags) - backwards compatible
  const pathItemNames = Object.keys(flatWebhooks)
  return (
    <div className="webhooks">
      <h2>Webhooks</h2>
      {pathItemNames.map((pathItemName) => (
        <div key={`${pathItemName}-webhook`}>
          {flatWebhooks[pathItemName].map((operationDTO) => (
            <OperationContainer
              key={`${pathItemName}-${operationDTO.method}-webhook`}
              op={operationDTO.operation}
              tag="webhooks"
              method={operationDTO.method}
              path={pathItemName}
              specPath={List(operationDTO.specPath)}
              allowTryItOut={false}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

Webhooks.propTypes = {
  specSelectors: PropTypes.shape({
    selectWebhooksOperations: PropTypes.func.isRequired,
    selectWebhooksOperationsByTag: PropTypes.func.isRequired,
    url: PropTypes.func.isRequired,
  }).isRequired,
  getComponent: PropTypes.func.isRequired,
  layoutSelectors: PropTypes.object.isRequired,
  layoutActions: PropTypes.object.isRequired,
  getConfigs: PropTypes.func.isRequired,
  oas3Selectors: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
}

export default Webhooks
