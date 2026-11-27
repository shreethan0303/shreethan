import { StoryStage, StoryReflection } from './project-story';

/** Project facts and file mapping supplied by Shreethan. Keep missing links null. */
export const cubeProject = {
    title: 'Rubik’s Cube Solving Robot',
    pagePath: '/projects/cube-solver',
    date: 'March 2023',
    brief: 'A six-axis Rubik’s Cube-solving robot I built in seventh grade.',
    details: 'More details coming soon.',
    videoUrl: '/projects/cube-solver/first-solve.mp4',
    videoPoster: '/projects/cube-solver/first-solve.jpg',
    cadUrl: null as string | null,
    githubUrl: null as string | null,
    // Narrative order, not a claim of exact recording dates. Reorder entries as needed.
    story: [
        {
            id: 'motor-test', title: 'Getting a stepper motor moving',
            media: [{ type: 'video', src: '/projects/cube-solver/stepper-motor-test.mp4', poster: '/projects/cube-solver/stepper-motor-test.jpg', caption: 'The first step: getting a stepper motor to work.' }],
            summary: 'More details coming soon.',
        },
        {
            id: 'one-axis', title: 'Single-axis testing',
            media: [
                { type: 'video', src: '/projects/cube-solver/single-axis-early-test.mp4', poster: '/projects/cube-solver/single-axis-early-test.jpg', aspectRatio: '9 / 16', caption: 'An early single-axis motion test.' },
                { type: 'video', src: '/projects/cube-solver/single-axis-testing.mp4', poster: '/projects/cube-solver/single-axis-testing.jpg', aspectRatio: '9 / 16', caption: 'More single-axis testing before coordinating multiple motors.' },
            ],
            summary: 'More details coming soon.',
        },
        {
            id: 'magnetic-frame', title: 'Frame iterations', media: [],
            summary: 'More details coming soon.',
        },
        {
            id: 'connections', title: 'Wiring issues (custom PCBs are so much better)',
            media: [{ type: 'image', src: '/projects/cube-solver/connector-issues.jpg', aspectRatio: '3 / 4', caption: 'The connector setup that sometimes lost a secure connection.' }],
            summary: 'More details coming soon.',
        },
        {
            id: 'two-axis', title: 'Two-axis testing',
            media: [{ type: 'video', src: '/projects/cube-solver/two-axis-test.mp4', poster: '/projects/cube-solver/two-axis-test.jpg', caption: 'Early two-axis testing with all six axes connected.' }],
            summary: 'More details coming soon.',
        },
        {
            id: 'six-axis', title: 'Success testing',
            media: [{ type: 'video', src: '/projects/cube-solver/six-axis-test.mp4', poster: '/projects/cube-solver/six-axis-test.jpg', caption: 'Full six-axis testing of the assembled robot.' }],
            summary: 'More details coming soon.',
        },
        {
            id: 'alignment', title: 'Step skipping and misaligned faces',
            media: [{ type: 'video', src: '/projects/cube-solver/alignment-debugging.mp4', poster: '/projects/cube-solver/alignment-debugging.jpg', caption: 'Debugging skipped steps, microstepping and face alignment.' }],
            summary: 'More details coming soon.',
        },
        {
            id: 'first-solves', title: 'First solves',
            media: [{ type: 'video', src: '/projects/cube-solver/first-solve.mp4', poster: '/projects/cube-solver/first-solve.jpg', aspectRatio: '822 / 1280', caption: 'A short clip from the first solve.' }],
            summary: 'More details coming soon.',
        },
    ] as StoryStage[],
    reflections: [{ title: '', text: 'More details coming soon.' }] as StoryReflection[],
};
