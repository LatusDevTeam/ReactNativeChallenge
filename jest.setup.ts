import { setProjectAnnotations } from "@storybook/react";
import * as previewAnnotations from "./.storybook/preview";

jest.useFakeTimers();

setProjectAnnotations([previewAnnotations]);
