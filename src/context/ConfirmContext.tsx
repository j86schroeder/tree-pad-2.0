import {
  DefaultButton,
  Dialog,
  DialogFooter,
  DialogType,
  PrimaryButton,
} from '@fluentui/react';
import { useId } from '@fluentui/react-components';
import React, {
  ReactComponentElement,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';

export type ConfirmContextType = {
  showConfirm: (confirmInfo: ConfirmDialogInfo) => void;
};

export type ConfirmDialogInfo = {
  title: string;
  buttons: {
    ok: string;
    cancel: string;
  };
  callback: (returnVal: any) => void;
};

export enum ConfirmType {
  CONFIRM = 'Confirm',
}

const ConfirmContext = React.createContext<ConfirmContextType | null>(null);

const confirmDialogStyles = {
  main: { maxWidth: 450, '& .ms-Dialog-inner': { paddingBottom: 0 } },
};

const Confirm = (props: {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  confirmInfo: ConfirmDialogInfo;
}) => {
  const { show, setShow, confirmInfo } = props;

  const labelId: string = useId('dialogLabel');
  const subTextId: string = useId('subTextLabel');

  const dialogContentProps = {
    type: DialogType.normal,
    title: 'Confirm',
    closeButtonAriaLabel: confirmInfo.buttons.cancel,
    subText: confirmInfo.title,
  };

  const modalProps = React.useMemo(
    () => ({
      titleAriaId: labelId,
      subtitleAriaId: subTextId,
      isBlocking: false,
      styles: confirmDialogStyles,
    }),
    [confirmInfo],
  );

  return (
    <Dialog
      hidden={!show}
      onDismiss={() => setShow(false)}
      dialogContentProps={dialogContentProps}
      modalProps={modalProps}
    >
      <DialogFooter>
        <PrimaryButton
          onClick={() => {
            setShow(false);
            confirmInfo.callback(true);
          }}
          text={confirmInfo.buttons.ok}
        />
        <DefaultButton
          onClick={() => {
            setShow(false);
            confirmInfo.callback(false);
          }}
          text={confirmInfo.buttons.cancel}
        />
      </DialogFooter>
    </Dialog>
  );
};

export const ConfirmProvider: React.FC<{ children: React.ReactNode }> = (
  props,
) => {
  const [confirmType, setConfirmType] = useState<ConfirmType | null>(null);
  const [confirmInfo, setConfirmInfo] = useState<ConfirmDialogInfo | null>(
    null,
  );
  const [isShowConfirm, setIsShowConfirm] = useState(false);
  const showConfirm = (confirmInfo: ConfirmDialogInfo) => {
    setConfirmType(ConfirmType.CONFIRM);
    setConfirmInfo(confirmInfo);
    setIsShowConfirm(true);
  };

  return (
    <ConfirmContext.Provider value={{ showConfirm }} {...props}>
      {props.children}
      {confirmType && confirmInfo && (
        <Confirm
          show={isShowConfirm}
          setShow={setIsShowConfirm}
          confirmInfo={confirmInfo}
        />
      )}
    </ConfirmContext.Provider>
  );
};

export const useConfirm = (): ConfirmContextType => {
  const context = React.useContext(ConfirmContext);
  if (context === null) {
    throw new Error('useConfirm must be used within a UserProvider');
  }

  return context;
};
