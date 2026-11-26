// Copyright (C) 2020-2022 Intel Corporation
// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React, { Dispatch, useEffect } from 'react';
import { AnyAction } from 'redux';
import { connect } from 'react-redux';
import Text from 'antd/lib/typography/Text';
import Radio, { RadioChangeEvent } from 'antd/lib/radio';
import Slider from 'antd/lib/slider';
import Checkbox, { CheckboxChangeEvent } from 'antd/lib/checkbox';
import Collapse from 'antd/lib/collapse';
import Button from 'antd/lib/button';

import ColorPicker from 'components/annotation-page/standard-workspace/objects-side-bar/color-picker';
import { ColorizeIcon } from 'icons';
import { ColorBy, CombinedState, Workspace } from 'reducers';
import { DimensionType, Job } from 'cvat-core-wrapper';
import { Canvas3d, OrientationVisibility } from 'cvat-canvas3d-wrapper';
import { collapseAppearance as collapseAppearanceAction } from 'actions/annotation-actions';
import {
    changeShapesColorBy as changeShapesColorByAction,
    changeShapesOpacity as changeShapesOpacityAction,
    changeSelectedShapesOpacity as changeSelectedShapesOpacityAction,
    changeShapesOutlinedBorders as changeShapesOutlinedBordersAction,
    changePointCloudBrightnessLevel as changePointCloudBrightnessLevelAction,
    changeShowBitmap as changeShowBitmapAction,
    changeShowProjections as changeShowProjectionsAction,
    changeShowDistanceOverlay as changeShowDistanceOverlayAction,
    changeDistanceRingCount as changeDistanceRingCountAction,
    changePointCloudHeightColors as changePointCloudHeightColorsAction,
    changePointCloudCuboidColors as changePointCloudCuboidColorsAction,
    changeOrientationVisibility as changeOrientationVisibilityAction,
} from 'actions/settings-actions';
import { registerComponentShortcuts } from 'actions/shortcuts-actions';
import GlobalHotKeys, { KeyMap } from 'utils/mousetrap-react';
import { ShortcutScope } from 'utils/enums';
import { subKeyMap } from 'utils/component-subkeymap';

const componentShortcuts = {
    SWITCH_COLOR_BY_APPEARANCE: {
        name: 'Switch objects appearance setting "Color by"',
        description: 'Objects color mode may be by object, label, or group',
        sequences: [],
        scope: ShortcutScope.ANNOTATION_PAGE,
    },
    TOGGLE_SHOW_BITMAP_APPEARANCE: {
        name: 'Switch objects appearance setting "Show bitmap"',
        description: 'Show or hide the bitmap layer on the canvas',
        sequences: [],
        scope: ShortcutScope.ANNOTATION_PAGE,
    },
};

registerComponentShortcuts(componentShortcuts);

interface StateToProps {
    appearanceCollapsed: boolean;
    colorBy: ColorBy;
    opacity: number;
    selectedOpacity: number;
    outlined: boolean;
    outlineColor: string;
    showBitmap: boolean;
    showProjections: boolean;
    showDistanceOverlay: boolean;
    distanceRingCount: number;
    orientationVisibility: OrientationVisibility;
    workspace: Workspace;
    jobInstance: Job;
    keyMap: KeyMap;
    pointCloudBrightness: number;
    showPointCloudHeightColors: boolean;
    showPointCloudCuboidColors: boolean;
    canvasInstance: Canvas3d | null;
}

interface DispatchToProps {
    collapseAppearance(): void;
    changeShapesColorBy(colorBy: ColorBy): void;
    changeShapesOpacity(value: number): void;
    changeSelectedShapesOpacity(value: number): void;
    changeShapesOutlinedBorders(outlined: boolean, color: string): void;
    changeShowBitmap(showBitmap: boolean): void;
    changeShowProjections(event: CheckboxChangeEvent): void;
    changeShowDistanceOverlay(showDistanceOverlay: boolean): void;
    changeDistanceRingCount(distanceRingCount: number): void;
    changeOrientationVisibility(orientationVisibility: Partial<OrientationVisibility>): void;
    changePointCloudBrightnessLevel(level: number): void;
    changePointCloudHeightColors(show: boolean): void;
    changePointCloudCuboidColors(show: boolean): void;
}

function mapStateToProps(state: CombinedState): StateToProps {
    const {
        annotation: {
            appearanceCollapsed,
            workspace,
            job: { instance: jobInstance },
            canvas: { instance: canvasInstance },
        },
        settings: {
            shapes: {
                colorBy, opacity, selectedOpacity, outlined, outlineColor, showBitmap, showProjections,
                showDistanceOverlay,
                distanceRingCount,
                orientationVisibility,
            },
        },
        shortcuts: { keyMap },
        settings: { player: { pointCloudBrightness, showPointCloudHeightColors, showPointCloudCuboidColors } },
    } = state;

    return {
        appearanceCollapsed,
        colorBy,
        opacity,
        selectedOpacity,
        outlined,
        outlineColor,
        showBitmap,
        showProjections,
        showDistanceOverlay,
        distanceRingCount,
        workspace,
        orientationVisibility,
        jobInstance: jobInstance as Job,
        keyMap,
        pointCloudBrightness,
        showPointCloudHeightColors,
        showPointCloudCuboidColors,
        canvasInstance: canvasInstance as Canvas3d | null,
    };
}

function mapDispatchToProps(dispatch: Dispatch<AnyAction>): DispatchToProps {
    return {
        collapseAppearance(): void {
            dispatch(collapseAppearanceAction());
        },
        changeShapesColorBy(colorBy: ColorBy): void {
            dispatch(changeShapesColorByAction(colorBy));
        },
        changeShapesOpacity(value: number): void {
            dispatch(changeShapesOpacityAction(value));
        },
        changeSelectedShapesOpacity(value: number): void {
            dispatch(changeSelectedShapesOpacityAction(value));
        },
        changeShapesOutlinedBorders(outlined: boolean, color: string): void {
            dispatch(changeShapesOutlinedBordersAction(outlined, color));
        },
        changeShowBitmap(showBitmap: boolean): void {
            dispatch(changeShowBitmapAction(showBitmap));
        },
        changeShowProjections(event: CheckboxChangeEvent): void {
            dispatch(changeShowProjectionsAction(event.target.checked));
        },
        changeShowDistanceOverlay(showDistanceOverlay: boolean): void {
            dispatch(changeShowDistanceOverlayAction(showDistanceOverlay));
        },
        changeDistanceRingCount(distanceRingCount: number): void {
            dispatch(changeDistanceRingCountAction(distanceRingCount));
        },
        changeOrientationVisibility(orientationVisibility: Partial<OrientationVisibility>): void {
            dispatch(changeOrientationVisibilityAction(orientationVisibility));
        },
        changePointCloudBrightnessLevel(level: number): void {
            dispatch(changePointCloudBrightnessLevelAction(level));
        },
        changePointCloudHeightColors(show: boolean): void {
            dispatch(changePointCloudHeightColorsAction(show));
        },
        changePointCloudCuboidColors(show: boolean): void {
            dispatch(changePointCloudCuboidColorsAction(show));
        },
    };
}

type Props = StateToProps & DispatchToProps;

function AppearanceBlock(props: Props): JSX.Element {
    const {
        appearanceCollapsed,
        colorBy,
        opacity,
        selectedOpacity,
        outlined,
        outlineColor,
        showBitmap,
        showProjections,
        orientationVisibility,
        collapseAppearance,
        changeShapesColorBy,
        changeShapesOpacity,
        changeSelectedShapesOpacity,
        changeShapesOutlinedBorders,
        changeShowBitmap,
        changeShowProjections,
        changeShowDistanceOverlay,
        changeDistanceRingCount,
        changePointCloudHeightColors,
        changePointCloudCuboidColors,
        changeOrientationVisibility,
        changePointCloudBrightnessLevel,
        jobInstance,
        keyMap,
        pointCloudBrightness,
        showPointCloudHeightColors,
        showPointCloudCuboidColors,
        canvasInstance,
        showDistanceOverlay,
        distanceRingCount,
    } = props;

    const is2D = jobInstance.dimension === DimensionType.DIMENSION_2D;
    const is3D = jobInstance.dimension === DimensionType.DIMENSION_3D;

    useEffect(() => {
        if (is3D && canvasInstance) {
            canvasInstance.setPointCloudBrightness(pointCloudBrightness / 100);
        }
    }, [is3D, canvasInstance, pointCloudBrightness]);

    useEffect(() => {
        if (is3D && canvasInstance) {
            canvasInstance.setPointCloudHeightColors(showPointCloudHeightColors);
        }
    }, [is3D, canvasInstance, showPointCloudHeightColors]);

    useEffect(() => {
        if (is3D && canvasInstance) {
            canvasInstance.setPointCloudCuboidColors(showPointCloudCuboidColors);
        }
    }, [is3D, canvasInstance, showPointCloudCuboidColors]);

    useEffect(() => {
        if (is3D && canvasInstance) {
            canvasInstance.setDistanceOverlayVisible(showDistanceOverlay);
        }
    }, [is3D, canvasInstance, showDistanceOverlay]);

    useEffect(() => {
        if (is3D && canvasInstance) {
            canvasInstance.setDistanceRingCount(distanceRingCount);
        }
    }, [is3D, canvasInstance, distanceRingCount]);
    const nextColorBy = {
        [ColorBy.LABEL]: ColorBy.INSTANCE,
        [ColorBy.INSTANCE]: ColorBy.GROUP,
        [ColorBy.GROUP]: ColorBy.LABEL,
    };

    const handlers: Record<keyof typeof componentShortcuts, (event?: KeyboardEvent) => void> = {
        SWITCH_COLOR_BY_APPEARANCE: (event: KeyboardEvent | undefined) => {
            event?.preventDefault();
            changeShapesColorBy(nextColorBy[colorBy]);
        },
        TOGGLE_SHOW_BITMAP_APPEARANCE: (event: KeyboardEvent | undefined) => {
            if (is2D) {
                event?.preventDefault();
                changeShowBitmap(!showBitmap);
            }
        },
    };

    return (
        <Collapse
            onChange={collapseAppearance}
            activeKey={appearanceCollapsed ? [] : ['appearance']}
            className='cvat-objects-appearance-collapse'
            items={[{
                label: (
                    <Text strong className='cvat-objects-appearance-collapse-header'>
                        Appearance
                    </Text>
                ),
                key: 'appearance',
                children: (
                    <div className='cvat-objects-appearance-content cvat-appearance-block'>
                        <GlobalHotKeys keyMap={subKeyMap(componentShortcuts, keyMap)} handlers={handlers} />
                        <Text type='secondary'>Color by</Text>
                        <Radio.Group
                            className='cvat-appearance-color-by-radio-group'
                            value={colorBy}
                            onChange={(event: RadioChangeEvent) => changeShapesColorBy(event.target.value)}
                        >
                            {Object.keys(nextColorBy).map((val) => (
                                <Radio.Button value={val} key={val}>{val}</Radio.Button>
                            ))}
                        </Radio.Group>
                        <Text type='secondary'>Opacity</Text>
                        <Slider
                            className='cvat-appearance-opacity-slider'
                            onChange={changeShapesOpacity}
                            value={opacity}
                            min={0}
                            max={100}
                        />
                        <Text type='secondary'>Selected opacity</Text>
                        <Slider
                            className='cvat-appearance-selected-opacity-slider'
                            onChange={changeSelectedShapesOpacity}
                            value={selectedOpacity}
                            min={0}
                            max={100}
                        />
                        <Checkbox
                            className='cvat-appearance-outlinded-borders-checkbox'
                            onChange={(event: CheckboxChangeEvent) => {
                                changeShapesOutlinedBorders(event.target.checked, outlineColor);
                            }}
                            checked={outlined}
                        >
                            Outlined borders
                            <ColorPicker
                                onChange={(color) => changeShapesOutlinedBorders(outlined, color)}
                                value={outlineColor}
                                placement='top'
                                resetVisible={false}
                            >
                                <Button className='cvat-appearance-outlined-borders-button' type='link' shape='circle'>
                                    <ColorizeIcon />
                                </Button>
                            </ColorPicker>
                        </Checkbox>
                        {is3D && (
                            <div className='cvat-appearance-cuboid-orientation-checkboxes'>
                                <Checkbox
                                    checked={orientationVisibility.x}
                                    onChange={(event: CheckboxChangeEvent) => {
                                        changeOrientationVisibility({
                                            x: event.target.checked,
                                            y: event.target.checked,
                                            z: event.target.checked,
                                        });
                                    }}
                                >
                                    Cuboid orientation
                                </Checkbox>
                            </div>
                        )}
                        {is3D && (
                            <div className='cvat-appearance-point-cloud-brightness'>
                                <div className='cvat-appearance-point-cloud-brightness-header'>
                                    <Text type='secondary'>Point cloud brightness</Text>
                                    <Text className='cvat-appearance-point-cloud-brightness-value'>
                                        {pointCloudBrightness}%
                                    </Text>
                                </div>
                                <Slider
                                    min={100}
                                    max={900}
                                    value={pointCloudBrightness}
                                    tooltip={{
                                        open: false,
                                    }}
                                    onChange={(value: number | [number, number]) => {
                                        changePointCloudBrightnessLevel(value as number);
                                    }}
                                />
                            </div>
                        )}
                        {is3D && (
                            <label className='cvat-appearance-height-colors-checkbox'>
                                <input
                                    type='checkbox'
                                    checked={Boolean(showPointCloudHeightColors)}
                                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                        const enabled = event.target.checked;
                                        changePointCloudHeightColors(enabled);
                                        if (canvasInstance) {
                                            canvasInstance.setPointCloudHeightColors(enabled);
                                        }
                                    }}
                                />
                                <span>Color by height</span>
                            </label>
                        )}
                        {is3D && (
                            <label className='cvat-appearance-height-colors-checkbox'>
                                <input
                                    type='checkbox'
                                    checked={Boolean(showPointCloudCuboidColors)}
                                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                        const enabled = event.target.checked;
                                        changePointCloudCuboidColors(enabled);
                                        if (canvasInstance) {
                                            canvasInstance.setPointCloudCuboidColors(enabled);
                                        }
                                    }}
                                />
                                <span>Color points by cuboid label</span>
                            </label>
                        )}
                        {is3D && (
                            <div className='cvat-appearance-distance-overlay'>
                                <Checkbox
                                    className='cvat-appearance-distance-overlay-checkbox'
                                    checked={showDistanceOverlay}
                                    onChange={(event: CheckboxChangeEvent) => {
                                        changeShowDistanceOverlay(event.target.checked);
                                    }}
                                >
                                    Show distances
                                </Checkbox>
                                <div className='cvat-appearance-distance-ring-count-header'>
                                    <Text type='secondary'>Distance rings</Text>
                                    <Text className='cvat-appearance-distance-ring-count-value'>
                                        {distanceRingCount}
                                    </Text>
                                </div>
                                <Slider
                                    min={3}
                                    max={7}
                                    step={1}
                                    value={distanceRingCount}
                                    disabled={!showDistanceOverlay}
                                    tooltip={{
                                        open: false,
                                    }}
                                    onChange={(value: number | [number, number]) => {
                                        changeDistanceRingCount(value as number);
                                    }}
                                />
                            </div>
                        )}
                        {is2D && (
                            <Checkbox
                                className='cvat-appearance-bitmap-checkbox'
                                onChange={(event: CheckboxChangeEvent) => {
                                    changeShowBitmap(event.target.checked);
                                }}
                                checked={showBitmap}
                            >
                                Show bitmap
                            </Checkbox>
                        )}
                        {is2D && (
                            <Checkbox
                                className='cvat-appearance-cuboid-projections-checkbox'
                                onChange={changeShowProjections}
                                checked={showProjections}
                            >
                                Show projections
                            </Checkbox>
                        )}
                    </div>
                ),
            }]}
        />
    );
}

export default connect(mapStateToProps, mapDispatchToProps)(React.memo(AppearanceBlock));
