// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { ChannelCredentials, Metadata, CallOptions } from '@grpc/grpc-js';
import { CheckoutServiceClient, PlaceOrderRequest, PlaceOrderResponse } from '../../protos/demo';

const { CHECKOUT_ADDR = '' } = process.env;

const CHECKOUT_TIMEOUT_MS = 30_000;

const client = new CheckoutServiceClient(CHECKOUT_ADDR, ChannelCredentials.createInsecure());

const CheckoutGateway = () => ({
  placeOrder(order: PlaceOrderRequest) {
    const deadline = new Date(Date.now() + CHECKOUT_TIMEOUT_MS);
    const options: CallOptions = { deadline };
    return new Promise<PlaceOrderResponse>((resolve, reject) =>
      client.placeOrder(order, new Metadata(), options, (error, response) => (error ? reject(error) : resolve(response)))
    );
  },
});

export default CheckoutGateway();
